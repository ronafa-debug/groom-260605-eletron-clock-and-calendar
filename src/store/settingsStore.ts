import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ClockFormat = '12' | '24'
export type TemperatureUnit = 'celsius' | 'fahrenheit'

interface SettingsState {
  clockFormat: ClockFormat
  darkMode: boolean
  alwaysOnTop: boolean
  showSeconds: boolean
  temperatureUnit: TemperatureUnit
  setClockFormat: (format: ClockFormat) => void
  setDarkMode: (enabled: boolean) => void
  setAlwaysOnTop: (enabled: boolean) => void
  setShowSeconds: (enabled: boolean) => void
  setTemperatureUnit: (unit: TemperatureUnit) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      clockFormat: '12',
      darkMode: true,
      alwaysOnTop: false,
      showSeconds: true,
      temperatureUnit: 'celsius',
      setClockFormat: (clockFormat) => set({ clockFormat }),
      setDarkMode: (darkMode) => set({ darkMode }),
      setAlwaysOnTop: (alwaysOnTop) => set({ alwaysOnTop }),
      setShowSeconds: (showSeconds) => set({ showSeconds }),
      setTemperatureUnit: (temperatureUnit) => set({ temperatureUnit }),
    }),
    { name: 'cozy-desk-clock-settings' },
  ),
)
