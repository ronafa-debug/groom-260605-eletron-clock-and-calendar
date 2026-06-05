import type { Dayjs } from 'dayjs'
import { getGreeting } from '../utils/dateUtils'

interface GreetingWidgetProps {
  now: Dayjs
}

export default function GreetingWidget({ now }: GreetingWidgetProps) {
  const { message, emoji } = getGreeting(now)

  return (
    <p className="theme-text-secondary text-xl font-light tracking-wide md:text-2xl">
      {message} {emoji}
    </p>
  )
}
