import { useClock } from '../hooks/useClock'
import { useClockStore } from '../store/clockStore'

interface ClockWindowProps {
  onClose: () => void
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Opens from the taskbar clock. Changes the desktop's time, not the computer's. */
export function ClockWindow({ onClose }: ClockWindowProps) {
  const now = useClock()
  const isRealTime = useClockStore((s) => s.offset === 0)
  const setTime = useClockStore((s) => s.setTime)
  const resetTime = useClockStore((s) => s.resetTime)

  const hours = now.getHours()
  const minutes = now.getMinutes()

  return (
    <div className="window clock-window" role="dialog" aria-label="Set Time">
      <div className="title-bar">
        <div className="title-bar-text">Set Time</div>
        <div className="title-bar-controls">
          <button type="button" aria-label="Close" onClick={onClose} />
        </div>
      </div>
      <div className="window-body clock-window-body">
        <input
          type="range"
          aria-label="Time of day"
          aria-valuetext={`${pad(hours)}:${pad(minutes)}`}
          min={0}
          max={24 * 60 - 1}
          value={hours * 60 + minutes}
          onChange={(e) => setTime(Math.floor(Number(e.target.value) / 60), Number(e.target.value) % 60)}
        />
        <div className="clock-window-row">
          <input
            type="time"
            aria-label="Time"
            value={`${pad(hours)}:${pad(minutes)}`}
            onChange={(e) => {
              if (!e.target.value) return // a part is still empty
              const [h, m] = e.target.value.split(':').map(Number)
              setTime(h, m)
            }}
          />
          <button type="button" disabled={isRealTime} onClick={resetTime}>
            Current time
          </button>
        </div>
      </div>
    </div>
  )
}
