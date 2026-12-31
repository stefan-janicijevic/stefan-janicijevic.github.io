import { useEffect, useState } from 'react'
import { wallpaperAt } from '../desktop/wallpapers'
import { useClock } from './useClock'

/** Wallpaper for the current time of day. A new one is swapped in only once it has loaded. */
export function useWallpaper(): string {
  const wanted = wallpaperAt(useClock())
  const [shown, setShown] = useState(wanted)

  useEffect(() => {
    if (wanted === shown) return
    const img = new Image()
    img.onload = () => setShown(wanted)
    img.src = wanted
    return () => {
      img.onload = null
    }
  }, [wanted, shown])

  return shown
}
