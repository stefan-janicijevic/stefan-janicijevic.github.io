import { useEffect, useState } from 'react'

/** Current time, refreshed right as each minute starts. */
export function useClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let id: number
    const tick = () => {
      window.clearTimeout(id)
      setNow(new Date())
      id = window.setTimeout(tick, 60_000 - (Date.now() % 60_000))
    }
    // Timers stall in background tabs and during sleep, so catch up on return.
    const onVisible = () => {
      if (!document.hidden) tick()
    }

    tick()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  return now
}
