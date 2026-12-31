import { useState } from 'react'
import { preload } from 'react-dom'
import { APPS, APP_ORDER } from '../apps/registry'
import { DesktopIcon } from './DesktopIcon'
import { Taskbar } from './Taskbar'
import { StartMenu } from './StartMenu'
import { BootScreen } from './BootScreen'
import { ShutdownModal } from './ShutdownModal'
import { WallpaperClock } from './WallpaperClock'
import { WindowManager } from '../windows/WindowManager'
import { useWallpaper } from '../hooks/useWallpaper'

export function Desktop() {
  const [startOpen, setStartOpen] = useState(false)
  const [booted, setBooted] = useState(false)
  const [shutdownOpen, setShutdownOpen] = useState(false)
  const wallpaper = useWallpaper()

  // Start the download during the boot screen, before the desktop needs it.
  preload(wallpaper, { as: 'image' })

  if (!booted) {
    return <BootScreen onDone={() => setBooted(true)} />
  }

  return (
    <div
      className={`desktop${startOpen || shutdownOpen ? ' menu-open' : ''}`}
      style={{ backgroundImage: `url('${wallpaper}')` }}
      onClick={() => startOpen && setStartOpen(false)}
    >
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

      <Taskbar startOpen={startOpen} onToggleStart={() => setStartOpen((v) => !v)} />
    </div>
  )
}
