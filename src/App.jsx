import { useState } from 'react'
import { getCurrentWeather } from './api/weather'
import SearchBar from './components/SearchBar'
import LocationFilters from './components/LocationFilters'
import WeatherCard from './components/WeatherCard'
import './App.css'

export default function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({ units: 'm' })

  async function handleSearch(query) {
    if (!query?.trim()) return
    setError(null)
    setWeather(null)
    setLoading(true)
    try {
      const data = await getCurrentWeather(query, {
        units: filters.units,
      })
      setWeather(data)
    } catch (err) {
      setError(err.message || 'Failed to fetch weather')
    } finally {
      setLoading(false)
    }
  }

  function handleFiltersChange(newFilters) {
    setFilters(newFilters)
    if (weather?.request?.query) {
      handleSearch(weather.request.query)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Weather</h1>
        <p className="tagline">Current conditions by city</p>
      </header>

      <div className="app-controls">
        <SearchBar onSearch={handleSearch} disabled={loading} />
        <LocationFilters value={filters} onChange={handleFiltersChange} />
      </div>

      <main className="app-main">
        {loading && (
          <div className="state state-loading" aria-live="polite">
            <div className="spinner" />
            <span>Loading weather…</span>
          </div>
        )}
        {error && (
          <div className="state state-error" role="alert">
            <span className="error-icon">⚠</span>
            <p>{error}</p>
          </div>
        )}
        {!loading && !error && weather && (
          <WeatherCard data={weather} units={filters.units} />
        )}
        {!loading && !error && !weather && (
          <div className="state state-empty">
            <p>Search for a city to see current weather.</p>
          </div>
        )}
      </main>
    </div>
  )
}
