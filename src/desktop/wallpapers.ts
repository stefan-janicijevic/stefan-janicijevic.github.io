const NIGHT = '/wallpaper.gif'

/* Hour (0-23, visitor's local time) each daytime wallpaper starts, in order.
   Night covers everything before the first and from the last entry on. */
const SCHEDULE = [
  { from: 5, src: '/wallpaper-sunrise.gif' },
  { from: 9, src: '/wallpaper-noon.gif' },
  { from: 17, src: '/wallpaper-sunset.gif' },
  { from: 20, src: NIGHT },
]

export function wallpaperAt(date: Date): string {
  return SCHEDULE.findLast(({ from }) => date.getHours() >= from)?.src ?? NIGHT
}
