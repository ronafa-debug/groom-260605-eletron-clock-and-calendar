import { useEffect } from 'react'
import { useSettingsStore, type ClockFormat, type TemperatureUnit } from '../store/settingsStore'

interface SettingsModalProps {
  open: boolean
  onClose: () => void
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
      <span className="theme-text text-sm">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${
          checked ? 'bg-[#EF4444]' : 'bg-[var(--theme-toggle-off)]'
        }`}
      >
        <span
          className={`block h-6 w-6 shrink-0 rounded-full bg-white shadow transition-transform duration-200 ease-in-out ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </label>
  )
}

function OptionGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}) {
  return (
    <div className="py-3">
      <p className="theme-text mb-2 text-sm">{label}</p>
      <div className="flex gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`flex-1 rounded-xl px-3 py-2 text-sm transition-colors ${
              value === option.value
                ? 'bg-[#EF4444] text-white'
                : 'bg-[var(--theme-option-inactive)] text-[var(--theme-option-inactive-text)] hover:bg-[var(--theme-hover)]'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function SettingsModal({ open, onClose }: SettingsModalProps) {
  const {
    clockFormat,
    darkMode,
    alwaysOnTop,
    showSeconds,
    temperatureUnit,
    setClockFormat,
    setDarkMode,
    setAlwaysOnTop,
    setShowSeconds,
    setTemperatureUnit,
  } = useSettingsStore()

  useEffect(() => {
    if (window.electronAPI) {
      void window.electronAPI.setAlwaysOnTop(alwaysOnTop)
    }
  }, [alwaysOnTop])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ backgroundColor: 'var(--theme-overlay)' }}
    >
      <div
        className="theme-surface theme-border w-full max-w-md rounded-3xl border p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="settings-title" className="theme-text text-lg font-medium">
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="theme-text-secondary theme-hover rounded-lg px-2 py-1 transition-colors hover:opacity-100"
            aria-label="Close settings"
          >
            ✕
          </button>
        </div>

        <div className="divide-y divide-[var(--theme-border)]">
          <OptionGroup<ClockFormat>
            label="Clock format"
            value={clockFormat}
            options={[
              { value: '12', label: '12-hour' },
              { value: '24', label: '24-hour' },
            ]}
            onChange={setClockFormat}
          />

          <ToggleRow label="Dark mode" checked={darkMode} onChange={setDarkMode} />
          <ToggleRow
            label="Always on top"
            checked={alwaysOnTop}
            onChange={setAlwaysOnTop}
          />
          <ToggleRow label="Show seconds" checked={showSeconds} onChange={setShowSeconds} />

          <OptionGroup<TemperatureUnit>
            label="Temperature unit"
            value={temperatureUnit}
            options={[
              { value: 'celsius', label: 'Celsius' },
              { value: 'fahrenheit', label: 'Fahrenheit' },
            ]}
            onChange={setTemperatureUnit}
          />
        </div>

        <p className="theme-text-secondary mt-4 text-center text-xs">
          Press F11 for full screen
        </p>
      </div>
    </div>
  )
}
