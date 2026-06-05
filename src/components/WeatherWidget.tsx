import { useWeather } from '../hooks/useWeather'
import { useSettingsStore } from '../store/settingsStore'
import { formatTemperature } from '../utils/weatherUtils'

export default function WeatherWidget() {
  const { weather, loading } = useWeather()
  const temperatureUnit = useSettingsStore((s) => s.temperatureUnit)
  const { value, symbol } = formatTemperature(weather.tempCelsius, temperatureUnit)

  return (
    <div className="flex w-full flex-nowrap items-center justify-center gap-5 text-lg">
      <span className="theme-text inline-flex shrink-0 items-center gap-2 font-light tabular-nums whitespace-nowrap">
        <span className="text-2xl leading-none" role="img" aria-label={weather.condition}>
          {weather.icon}
        </span>
        {loading ? '—' : `${value}${symbol}`}
      </span>

      <span className="theme-text-secondary shrink-0" aria-hidden="true">
        ·
      </span>

      <span className="theme-text shrink-0 font-medium whitespace-nowrap">{weather.location}</span>

      <span className="theme-text-secondary shrink-0" aria-hidden="true">
        ·
      </span>

      <span className="theme-text-secondary shrink-0 whitespace-nowrap">
        Humidity {loading ? '—' : `${weather.humidity}%`}
      </span>
    </div>
  )
}
