import { create } from 'zustand'

interface ClockStoreState {
  now: Date
  /** How far the desktop clock is from the real one, in ms. Not saved, so a refresh brings back real time. */
  offset: number
  tick: () => void
  setTime: (hours: number, minutes: number) => void
  resetTime: () => void
}

export const useClockStore = create<ClockStoreState>((set) => ({
  now: new Date(),
  offset: 0,

  tick: () => set((state) => ({ now: new Date(Date.now() + state.offset) })),

  setTime: (hours, minutes) => {
    const now = new Date()
    now.setHours(hours, minutes, 0, 0)
    set({ now, offset: now.getTime() - Date.now() })
  },

  resetTime: () => set({ now: new Date(), offset: 0 }),
}))
