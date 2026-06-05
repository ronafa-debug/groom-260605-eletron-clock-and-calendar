import dayjs from 'dayjs'
import type { ClockFormat } from '../store/settingsStore'

export function formatDigitalTime(date: dayjs.Dayjs, format: ClockFormat, showSeconds: boolean): string {
  if (format === '24') {
    return showSeconds ? date.format('HH:mm:ss') : date.format('HH:mm')
  }
  return showSeconds ? date.format('hh:mm:ss A') : date.format('hh:mm A')
}

export function getGreeting(date: dayjs.Dayjs): { message: string; emoji: string } {
  const hour = date.hour()

  if (hour >= 5 && hour < 12) {
    return { message: 'Good Morning', emoji: '☀️' }
  }
  if (hour >= 12 && hour < 18) {
    return { message: 'Good Afternoon', emoji: '🌿' }
  }
  return { message: 'Good Evening', emoji: '🌙' }
}

export function getMonthName(date: dayjs.Dayjs): string {
  return date.format('MMMM').toUpperCase()
}

export function getCalendarDays(date: dayjs.Dayjs): (dayjs.Dayjs | null)[] {
  const startOfMonth = date.startOf('month')
  const daysInMonth = date.daysInMonth()
  const startWeekday = startOfMonth.day()

  const days: (dayjs.Dayjs | null)[] = []

  for (let i = 0; i < startWeekday; i++) {
    days.push(null)
  }

  for (let d = 1; d <= daysInMonth; d++) {
    days.push(startOfMonth.date(d))
  }

  return days
}

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function getClockAngles(date: dayjs.Dayjs) {
  const ms = date.millisecond()
  const seconds = date.second() + ms / 1000
  const minutes = date.minute() + seconds / 60
  const hours = (date.hour() % 12) + minutes / 60

  return {
    second: seconds * 6,
    minute: minutes * 6,
    hour: hours * 30,
  }
}
