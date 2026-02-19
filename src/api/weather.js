const BASE_URL = 'https://api.weatherstack.com/current';
const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY;

/**
 * Fetch current weather for a location.
 * @param {string} query - City name, zip code, or IP
 * @param {Object} options - { units: 'm'|'f'|'s', language: string }
 * @returns {Promise<Object>} API response
 */
export async function getCurrentWeather(query, options = {}) {
  const params = new URLSearchParams({
    access_key: API_KEY,
    query: query.trim(),
    units: options.units || 'm',
  });
  const res = await fetch(`${BASE_URL}?${params}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.info || 'Request failed');
  if (data.success === false) throw new Error(data?.error?.info || 'API error');
  return data;
}
