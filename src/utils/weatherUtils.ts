export type WeatherCondition = 'Sunny' | 'Cloudy' | 'Rain' | 'Snow' | 'Clear'

export interface WeatherData {
  tempCelsius: number
  humidity: number
  location: string
  condition: WeatherCondition
  icon: string
  description: string
}

const WEATHER_ICONS: Record<string, string> = {
  Clear: '☀️',
  Sunny: '☀️',
  Clouds: '☁️',
  Cloudy: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Fog: '🌫️',
}

export function mapWeatherCondition(main: string): WeatherCondition {
  const normalized = main.toLowerCase()

  if (normalized.includes('clear')) return 'Sunny'
  if (normalized.includes('cloud')) return 'Cloudy'
  if (normalized.includes('rain') || normalized.includes('drizzle') || normalized.includes('thunder')) {
    return 'Rain'
  }
  if (normalized.includes('snow')) return 'Snow'
  return 'Clear'
}

export function getWeatherIcon(main: string): string {
  return WEATHER_ICONS[main] ?? '🌤️'
}

export function celsiusToFahrenheit(celsius: number): number {
  return Math.round((celsius * 9) / 5 + 32)
}

export function formatTemperature(
  celsius: number,
  unit: 'celsius' | 'fahrenheit',
): { value: number; symbol: string } {
  if (unit === 'fahrenheit') {
    return { value: celsiusToFahrenheit(celsius), symbol: '°F' }
  }
  return { value: Math.round(celsius), symbol: '°C' }
}

export const DEFAULT_WEATHER: WeatherData = {
  tempCelsius: 26,
  humidity: 55,
  location: 'Gwangju, KR',
  condition: 'Sunny',
  icon: '☀️',
  description: 'Sunny',
}
