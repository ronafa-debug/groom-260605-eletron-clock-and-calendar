import type { Dayjs } from 'dayjs'
import { getCalendarDays, getMonthName, WEEKDAYS } from '../utils/dateUtils'

interface CalendarWidgetProps {
  now: Dayjs
}

export default function CalendarWidget({ now }: CalendarWidgetProps) {
  const days = getCalendarDays(now)
  const today = now.date()

  return (
    <div className="w-72 shrink-0">
      <h2 className="theme-text-secondary mb-3 text-center text-sm font-medium tracking-[0.35em]">
        {getMonthName(now)}
      </h2>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((day) => (
          <div key={day} className="theme-text-secondary py-1 text-xs font-medium opacity-80">
            {day}
          </div>
        ))}

        {days.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} />
          }

          const isToday = day.date() === today

          return (
            <div
              key={day.format('YYYY-MM-DD')}
              className={`flex h-8 items-center justify-center rounded-lg text-sm transition-colors ${
                isToday
                  ? 'bg-[#EF4444] font-semibold text-white shadow-[0_0_20px_rgba(239,68,68,0.35)]'
                  : 'theme-text theme-hover opacity-80'
              }`}
            >
              {day.date()}
            </div>
          )
        })}
      </div>
    </div>
  )
}
