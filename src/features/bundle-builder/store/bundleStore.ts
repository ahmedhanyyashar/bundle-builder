import { create }   from "zustand"
import { persist }  from "zustand/middleware"
import type { BundleStore } from "@/features/bundle-builder/types"

/// Demo data as inital state
const SEED_QUANTITIES: Record<string, number> = {
  "cam-v4-white":       1,
  "cam-pan-v3-white":   2,
  "motion-sensor":      2,
  "sense-hub":          1,
  "microsd-256":        2,
  "plan-cam-unlimited": 1,
}
const SEED_ACTIVE_VARIANTS: Record<string, string> = {
  "cam-v4":            "cam-v4-white",
  "cam-pan-v3":        "cam-pan-v3-white",
  "cam-floodlight-v2": "cam-floodlight-v2-white",
  "cam-doorbell-duo":  "cam-doorbell-duo",
  "cam-battery-pro":   "cam-battery-pro-white",
  "plan-cam-unlimited":"plan-cam-unlimited",
  "motion-sensor":     "motion-sensor",
  "sense-hub":         "sense-hub",
  "microsd-256":       "microsd-256",
}

export const useBundleStore = create<BundleStore>()(
  persist(
    (set, get) => ({
      quantities:     SEED_QUANTITIES,
      activeVariants: SEED_ACTIVE_VARIANTS,
      openStep:       1,

      setQty: (variantId, qty) =>
        set(s => ({ quantities: { ...s.quantities, [variantId]: Math.max(0, qty) } })),

      increment: (variantId) =>
        set(s => ({ quantities: { ...s.quantities, [variantId]: (s.quantities[variantId] ?? 0) + 1 } })),

      decrement: (variantId) => {
        const current = get().quantities[variantId] ?? 0
        if (current <= 0) return
        set(s => ({ quantities: { ...s.quantities, [variantId]: current - 1 } }))
      },

      setActiveVariant: (productId, variantId) =>
        set(s => ({ activeVariants: { ...s.activeVariants, [productId]: variantId } })),

      setOpenStep: (step) => set({ openStep: step }),

      saveSystem: () => { /* persist middleware handles storage; callers show confirmation  */ },

      resetSystem: () => set({ quantities: SEED_QUANTITIES, activeVariants: SEED_ACTIVE_VARIANTS, openStep: 1 }),
    }),
    {
      name:        "bundle-config",
      partialize:  s => ({ quantities: s.quantities, activeVariants: s.activeVariants }),
    }
  )
)
