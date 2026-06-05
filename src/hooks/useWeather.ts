import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  DEFAULT_WEATHER,
  getWeatherIcon,
  mapWeatherCondition,
  type WeatherData,
} from '../utils/weatherUtils'
import { useSettingsStore } from '../store/settingsStore'

interface OpenWeatherResponse {
  name: string
  sys: { country: string }
  main: { temp: number; humidity: number }
  weather: Array<{ main: string; description: string }>
}

export function useWeather(city = 'Gwangju', country = 'KR') {
  const [weather, setWeather] = useState<WeatherData>(DEFAULT_WEATHER)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

    if (!apiKey) {
      setWeather(DEFAULT_WEATHER)
      setError(null)
      setLoading(false)
      return
    }

    let cancelled = false

    const fetchWeather = async () => {
      try {
        setLoading(true)
        const { data } = await axios.get<OpenWeatherResponse>(
          'https://api.openweathermap.org/data/2.5/weather',
          {
            params: {
              q: `${city},${country}`,
              appid: apiKey,
              units: 'metric',
            },
          },
        )

        if (cancelled) return

        const main = data.weather[0]?.main ?? 'Clear'

        setWeather({
          tempCelsius: data.main.temp,
          humidity: data.main.humidity,
          location: `${data.name}, ${data.sys.country}`,
          condition: mapWeatherCondition(main),
          icon: getWeatherIcon(main),
          description: data.weather[0]?.description ?? 'Clear',
        })
        setError(null)
      } catch {
        if (!cancelled) {
          setWeather(DEFAULT_WEATHER)
          setError('Unable to load weather')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void fetchWeather()
    const interval = setInterval(fetchWeather, 15 * 60 * 1000)

    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [city, country])

  return { weather, loading, error }
}
