import { create } from 'zustand'

interface DevelopmentStore {
  saturation: number
  increase: () => void
  reset: () => void
}

export const useDevelopmentStore = create<DevelopmentStore>(
  (set) => ({
    saturation: 0,

    increase: () =>
      set((state) => ({
        saturation: Math.min(state.saturation + 1, 10),
      })),

    reset: () =>
      set({
        saturation: 0,
      }),
  }),
)