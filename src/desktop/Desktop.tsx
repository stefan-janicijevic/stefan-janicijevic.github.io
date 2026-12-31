import { useState } from 'react'
import { preload } from 'react-dom'
import { APPS, APP_ORDER } from '../apps/registry'
import { DesktopIcon } from './DesktopIcon'
import { Taskbar } from './Taskbar'
import { StartMenu } from './StartMenu'
import { BootScreen } from './BootScreen'
import { ShutdownModal } from './ShutdownModal'
import { ClockWindow } from './ClockWindow'
import { Wallpaper } from './Wallpaper'
import { WallpaperClock } from './WallpaperClock'
import { wallpaperAt } from './wallpapers'
import { WindowManager } from '../windows/WindowManager'
import { useClock, useClockTicker } from '../hooks/useClock'

export function Desktop() {
  const [startOpen, setStartOpen] = useState(false)
  const [booted, setBooted] = useState(false)
  const [shutdownOpen, setShutdownOpen] = useState(false)
  const [clockOpen, setClockOpen] = useState(false)
  const wallpaper = wallpaperAt(useClock())
  useClockTicker()

  // Start the download during the boot screen, before the desktop needs it.
  preload(wallpaper, { as: 'image' })

  if (!booted) {
    return <BootScreen onDone={() => setBooted(true)} />
  }

  return (
    <div
      className={`desktop${startOpen || shutdownOpen || clockOpen ? ' menu-open' : ''}`}
      onClick={() => {
        if (startOpen) setStartOpen(false)
        if (clockOpen) setClockOpen(false)
      }}
    >
      <Wallpaper src={wallpaper} />
      <WallpaperClock />

      <div className="desktop-icons">
        {APP_ORDER.map((appId) => (
          <DesktopIcon key={appId} app={APPS[appId]} />
        ))}
      </div>

      <WindowManager />

      {startOpen && (
        <div onClick={(e) => e.stopPropagation()}>
          <StartMenu onClose={() => setStartOpen(false)} onShutdown={() => setShutdownOpen(true)} />
        </div>
      )}

      {shutdownOpen && (
        <div onClick={(e) => e.stopPropagation()}>
          <ShutdownModal onClose={() => setShutdownOpen(false)} />
        </div>
      )}

      {clockOpen && (
        <div onClick={(e) => e.stopPropagation()}>
          <ClockWindow onClose={() => setClockOpen(false)} />
        </div>
      )}

      <Taskbar
        startOpen={startOpen}
        onToggleStart={() => setStartOpen((v) => !v)}
        clockOpen={clockOpen}
        onToggleClock={() => setClockOpen((v) => !v)}
      />
    </div>
  )
}
