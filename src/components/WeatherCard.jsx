import './WeatherCard.css'

export default function WeatherCard({ data, units }) {
  const { location, current } = data
  const temp = current?.temperature
  const desc = current?.weather_descriptions?.[0] ?? '—'
  const iconUrl = current?.weather_icons?.[0]
  const unitLabel = units === 'm' ? '°C' : units === 'f' ? '°F' : ' K'

  return (
    <article className="weather-card">
      <div className="weather-card-header">
        <h2 className="weather-location">
          {location?.name}
          {location?.region && `, ${location.region}`}
        </h2>
        {location?.country && (
          <span className="weather-country">{location.country}</span>
        )}
      </div>

      <div className="weather-card-body">
        <div className="weather-visual">
          {iconUrl && (
            <img
              src={iconUrl}
              alt=""
              className="weather-icon"
              width={64}
              height={64}
            />
          )}
          <div className="weather-temp" aria-label={`Temperature: ${temp} ${unitLabel}`}>
            {temp != null ? `${temp}${unitLabel}` : '—'}
          </div>
        </div>
        <p className="weather-desc">{desc}</p>
      </div>

      {location?.localtime && (
        <p className="weather-time">
          Local time: {location.localtime}
        </p>
      )}
    </article>
  )
}
