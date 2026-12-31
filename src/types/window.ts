export type AppId = 'about' | 'skills' | 'projects' | 'resume' | 'terminal' | 'browser'

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export interface WindowInstance {
  id: string
  appId: AppId
  title: string
  icon: string
  rect: Rect
  zIndex: number
  minimized: boolean
  maximized: boolean
  prevRect: Rect | null
  /** Browser only: addresses to open in tabs. The last one is in front. */
  startTabs?: string[]
}
