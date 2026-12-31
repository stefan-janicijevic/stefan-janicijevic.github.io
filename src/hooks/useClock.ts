import { useEffect } from 'react'
import { useClockStore } from '../store/clockStore'

/** Time on the desktop clock: the current time, unless it was changed from the taskbar. */
export function useClock() {
  return useClockStore((s) => s.now)
}

/** Keeps the desktop clock running, refreshed right as each minute starts. Use it once. */
export function useClockTicker() {
  const offset = useClockStore((s) => s.offset)
  const tick = useClockStore((s) => s.tick)

  useEffect(() => {
    let id: number
    const run = () => {
      window.clearTimeout(id)
      tick()
      id = window.setTimeout(run, 60_000 - ((Date.now() + offset) % 60_000))
    }
    // Timers stall in background tabs and during sleep, so catch up on return.
    const onVisible = () => {
      if (!document.hidden) run()
    }

    run()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [offset, tick])
}
