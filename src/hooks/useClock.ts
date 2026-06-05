import { useEffect, useState } from 'react'
import dayjs, { type Dayjs } from 'dayjs'

export function useClock() {
  const [now, setNow] = useState<Dayjs>(() => dayjs())

  useEffect(() => {
    let frameId = 0

    const tick = () => {
      setNow(dayjs())
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return now
}
