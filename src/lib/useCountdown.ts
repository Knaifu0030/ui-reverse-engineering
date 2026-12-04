import { useEffect, useState } from 'react'

const pad = (n: number) => String(n).padStart(2, '0')

/** Ticks every second and returns the time left until the next local midnight. */
export function useCountdownToMidnight() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const midnight = new Date(now)
  midnight.setHours(24, 0, 0, 0)
  const seconds = Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000))

  return {
    hours: pad(Math.floor(seconds / 3600)),
    minutes: pad(Math.floor((seconds % 3600) / 60)),
    seconds: pad(seconds % 60),
  }
}
