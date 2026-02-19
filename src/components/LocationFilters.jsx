import './LocationFilters.css'

const UNITS = [
  { value: 'm', label: 'Celsius (°C)' },
  { value: 'f', label: 'Fahrenheit (°F)' },
  { value: 's', label: 'Scientific (K)' },
]

export default function LocationFilters({ value, onChange }) {
  function handleUnitChange(e) {
    onChange({ ...value, units: e.target.value })
  }

  return (
    <div className="location-filters" role="group" aria-label="Location filters">
      <div className="filter-group">
        <label htmlFor="unit-filter">Temperature unit</label>
        <select
          id="unit-filter"
          value={value.units}
          onChange={handleUnitChange}
          className="filter-select"
        >
          {UNITS.map((u) => (
            <option key={u.value} value={u.value}>{u.label}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
