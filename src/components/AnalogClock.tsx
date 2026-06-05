import type { Dayjs } from 'dayjs'
import { getClockAngles } from '../utils/dateUtils'
import { useSettingsStore } from '../store/settingsStore'

interface AnalogClockProps {
  now: Dayjs
}

function ClockHand({
  angle,
  length,
  width,
  color,
  className = '',
}: {
  angle: number
  length: number
  width: number
  color: string
  className?: string
}) {
  return (
    <div
      className={`absolute left-1/2 top-1/2 origin-bottom ${className}`}
      style={{
        width,
        height: length,
        marginLeft: -width / 2,
        marginTop: -length,
        transform: `rotate(${angle}deg)`,
        backgroundColor: color,
        borderRadius: width,
      }}
    />
  )
}

export default function AnalogClock({ now }: AnalogClockProps) {
  const showSeconds = useSettingsStore((s) => s.showSeconds)
  const darkMode = useSettingsStore((s) => s.darkMode)
  const { hour, minute, second } = getClockAngles(now)

  const hourColor = darkMode ? '#FFFFFF' : '#111827'
  const minuteColor = darkMode ? '#E5E7EB' : '#374151'

  return (
    <div className="relative flex h-52 w-52 items-center justify-center">
      <div
        className="absolute inset-0 rounded-full border shadow-[0_0_60px_rgba(239,68,68,0.08)]"
        style={{
          borderColor: 'var(--theme-border)',
          backgroundColor: 'var(--theme-clock-face)',
        }}
      />

      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute left-1/2 top-3 h-3 w-0.5 -translate-x-1/2 rounded-full"
          style={{
            backgroundColor: 'var(--theme-clock-tick)',
            transform: `rotate(${i * 30}deg) translateX(-50%)`,
            transformOrigin: '50% 92px',
          }}
        />
      ))}

      <div
        className="absolute inset-4 rounded-full border"
        style={{ borderColor: 'var(--theme-border)' }}
      />

      <ClockHand angle={hour} length={52} width={4} color={hourColor} className="opacity-90" />
      <ClockHand angle={minute} length={68} width={3} color={minuteColor} />
      {showSeconds && (
        <ClockHand angle={second} length={74} width={2} color="#EF4444" className="opacity-90" />
      )}

      <div className="absolute h-3 w-3 rounded-full bg-[#EF4444] shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
    </div>
  )
}
