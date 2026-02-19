import { useState } from 'react'
import './SearchBar.css'

export default function SearchBar({ onSearch, disabled }) {
  const [query, setQuery] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Search city (e.g. London, New York)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        disabled={disabled}
        aria-label="City name"
      />
      <button
        type="submit"
        className="search-btn"
        disabled={disabled || !query.trim()}
        aria-label="Search weather"
      >
        Search
      </button>
    </form>
  )
}
