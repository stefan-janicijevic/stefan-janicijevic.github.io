import { useEffect, useState } from 'react'

interface WallpaperProps {
  src: string
}

/** Desktop background. A new wallpaper loads first, then fades in over the old one. */
export function Wallpaper({ src }: WallpaperProps) {
  const [layers, setLayers] = useState([{ id: 0, src }])
  const top = layers[layers.length - 1]

  useEffect(() => {
    if (src === top.src) return
    const img = new Image()
    img.onload = () => setLayers((prev) => [...prev, { id: top.id + 1, src }])
    img.src = src
    return () => {
      img.onload = null
    }
  }, [src, top])

  return layers.map((layer, i) => (
    <div
      key={layer.id}
      className="wallpaper"
      style={{ backgroundImage: `url('${layer.src}')` }}
      onAnimationEnd={() => setLayers((prev) => prev.slice(prev.indexOf(layers[i])))}
    />
  ))
}
