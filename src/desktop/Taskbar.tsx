import { useWindowStore } from '../store/windowStore'
import { IconGlyph } from '../apps/IconGlyph'
import { useClock } from '../hooks/useClock'

interface TaskbarProps {
  startOpen: boolean
  onToggleStart: () => void
  clockOpen: boolean
  onToggleClock: () => void
}

export function Taskbar({ startOpen, onToggleStart, clockOpen, onToggleClock }: TaskbarProps) {
  const windows = useWindowStore((s) => s.windows)
  const focusedId = useWindowStore((s) => s.focusedId)
  const focusWindow = useWindowStore((s) => s.focusWindow)
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow)
  const now = useClock()

  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

  return (
    <div className="taskbar">
      <button
        type="button"
        className={`taskbar-start-button${startOpen ? ' active' : ''}`}
        onClick={onToggleStart}
      >
        <IconGlyph icon="/icons/windows98.png" className="taskbar-icon" /> Start
      </button>
      <div className="taskbar-windows">
        {windows.map((w) => {
          const isActive = w.id === focusedId && !w.minimized
          return (
            <button
              type="button"
              key={w.id}
              className={`taskbar-window-button${isActive ? ' active' : ''}`}
              onClick={() => {
                if (isActive) minimizeWindow(w.id)
                else focusWindow(w.id)
              }}
            >
              <IconGlyph icon={w.icon} className="taskbar-icon" /> {w.title}
            </button>
          )
        })}
      </div>
      <button
        type="button"
        className="taskbar-clock"
        title="Change the time"
        aria-expanded={clockOpen}
        onClick={onToggleClock}
      >
        {time}
      </button>
    </div>
  )
}
