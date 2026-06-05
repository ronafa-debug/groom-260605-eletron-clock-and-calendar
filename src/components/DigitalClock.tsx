import type { Dayjs } from 'dayjs'
import { formatDigitalTime } from '../utils/dateUtils'
import { useSettingsStore } from '../store/settingsStore'

interface DigitalClockProps {
  now: Dayjs
}

export default function DigitalClock({ now }: DigitalClockProps) {
  const clockFormat = useSettingsStore((s) => s.clockFormat)
  const showSeconds = useSettingsStore((s) => s.showSeconds)

  return (
    <p className="theme-text text-5xl font-light tracking-[0.2em] tabular-nums md:text-6xl">
      {formatDigitalTime(now, clockFormat, showSeconds)}
    </p>
  )
}
