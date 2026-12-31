import { create } from 'zustand'
import { APPS } from '../apps/registry'
import { resolveAddress, windowTitle } from '../browser/pages'
import { startTabs } from '../data/sites'
import type { AppId, Rect, WindowInstance } from '../types/window'

let nextId = 1

interface WindowStoreState {
  windows: WindowInstance[]
  focusedId: string | null
  openWindow: (appId: AppId) => void
  closeWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  toggleMaximize: (id: string) => void
  focusWindow: (id: string) => void
  updateWindowRect: (id: string, rect: Rect) => void
  setWindowTitle: (id: string, title: string) => void
}

function topZIndex(windows: WindowInstance[]): number {
  return windows.reduce((max, w) => Math.max(max, w.zIndex), 0)
}

// Keeps a new window inside the screen, and a second one of the same app a step away from the first.
function startRect(appId: AppId, windows: WindowInstance[]): Rect {
  const { x, y, width, height } = APPS[appId].defaultRect
  const step = 24 * (windows.filter((w) => w.appId === appId).length % 6)
  const w = Math.min(width, window.innerWidth - 16)
  const h = Math.min(height, window.innerHeight - 48)
  return {
    x: Math.max(8, Math.min(x + step, window.innerWidth - w - 8)),
    y: Math.max(8, Math.min(y + step, window.innerHeight - h - 40)),
    width: w,
    height: h,
  }
}

function createWindow(appId: AppId, windows: WindowInstance[]): WindowInstance {
  const def = APPS[appId]
  return {
    id: `${appId}-${nextId++}`,
    appId,
    title: def.title,
    icon: def.icon,
    rect: startRect(appId, windows),
    zIndex: topZIndex(windows) + 1,
    minimized: false,
    maximized: false,
    prevRect: null,
  }
}

export const useWindowStore = create<WindowStoreState>((set, get) => ({
  // The browser is already running, minimized, when the desktop starts.
  windows: [
    {
      ...createWindow('browser', []),
      title: windowTitle(resolveAddress(startTabs[startTabs.length - 1])),
      minimized: true,
      startTabs,
    },
  ],
  focusedId: null,

  openWindow: (appId) => {
    const existing = APPS[appId].multiWindow ? undefined : get().windows.find((w) => w.appId === appId)
    if (existing) {
      const z = topZIndex(get().windows) + 1
      set((state) => ({
        windows: state.windows.map((w) =>
          w.id === existing.id ? { ...w, minimized: false, zIndex: z } : w,
        ),
        focusedId: existing.id,
      }))
      return
    }

    const instance = createWindow(appId, get().windows)
    set((state) => ({
      windows: [...state.windows, instance],
      focusedId: instance.id,
    }))
  },

  closeWindow: (id) => {
    set((state) => {
      const windows = state.windows.filter((w) => w.id !== id)
      const focusedId =
        state.focusedId === id
          ? (windows.filter((w) => !w.minimized).sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null)
          : state.focusedId
      return { windows, focusedId }
    })
  },

  minimizeWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, minimized: true } : w)),
      focusedId: state.focusedId === id ? null : state.focusedId,
    }))
  },

  toggleMaximize: (id) => {
    set((state) => ({
      windows: state.windows.map((w) => {
        if (w.id !== id) return w
        if (w.maximized) {
          return { ...w, maximized: false, rect: w.prevRect ?? w.rect, prevRect: null }
        }
        return { ...w, maximized: true, prevRect: w.rect }
      }),
    }))
  },

  focusWindow: (id) => {
    const state = get()
    const target = state.windows.find((w) => w.id === id)
    if (!target) return
    const z = topZIndex(state.windows) + 1
    set({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, minimized: false, zIndex: z } : w,
      ),
      focusedId: id,
    })
  },

  updateWindowRect: (id, rect) => {
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, rect } : w)),
    }))
  },

  setWindowTitle: (id, title) => {
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, title } : w)),
    }))
  },
}))
