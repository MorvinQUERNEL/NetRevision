import { create } from 'zustand'

interface FeatureFlagsState {
  paywallEnabled: boolean
  isLoaded: boolean
  fetch: () => Promise<void>
  setLocal: (paywallEnabled: boolean) => void
}

export const useFeatureFlagsStore = create<FeatureFlagsState>((set) => ({
  paywallEnabled: false,
  isLoaded: false,
  fetch: async () => {
    try {
      const res = await window.fetch('/api/config', {
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      set({
        paywallEnabled: Boolean(data.paywallEnabled),
        isLoaded: true,
      })
    } catch {
      set({ paywallEnabled: false, isLoaded: true })
    }
  },
  setLocal: (paywallEnabled) => set({ paywallEnabled }),
}))
