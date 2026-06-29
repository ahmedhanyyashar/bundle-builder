// ─── Domain ──────────────────────────────────────────────────────────────────

export type Category = "cameras" | "sensors" | "accessories" | "plan"
export type StepId   = 1 | 2 | 3 | 4

/**
 * A single purchasable option (e.g. "Wyze Cam v4 – White").
 * Products with no color choice have exactly one variant whose id === productId.
 */
export interface Variant {
  id:           string   // globally unique, e.g. "cam-v4-white"
  label:        string   // "White"
  color:       string   // hex color
  price:        number   // in cents — avoids float bugs
  oldPrice: number   
}

export interface Product {
  id:           string
  stepId:       StepId
  category:     Category
  name:         string
  description:  string
  image:        string
  variants:     Variant[] // empty array = no color selector, product has one implicit variant
  discount?:       string   
  learnMoreUrl?:string
}

// ─── Review panel ────────────────────────────────────────────────────────────

/** A resolved line item ready for the review panel */
export interface ReviewItem {
  variantId:    string
  productId:    string
  productName:  string
  variantLabel: string   // empty string if product has no variants
  image:        string
  price:        number
  oldPrice: number
  qty:          number
  category:     Category
  isFree?:      boolean  // Hub, free shipping
}

export type ReviewSection = {
  category: Category
  label:    string       // "Cameras", "Sensors", etc.
  items:    ReviewItem[]
}

// ─── Store ───────────────────────────────────────────────────────────────────

export interface BundleState {
  /** variantId → quantity. The single source of truth for all selections. */
  quantities:     Record<string, number>
  /**
   * productId → active variantId.
   * Switching colors updates this; qty for the old color is untouched.
   */
  activeVariants: Record<string, string>
  /** Which accordion step is currently open */
  openStep:       StepId
}

export interface BundleActions {
  setQty:          (variantId: string, qty: number) => void
  increment:       (variantId: string) => void
  decrement:       (variantId: string) => void
  setActiveVariant:(productId: string, variantId: string) => void
  setOpenStep:     (step: StepId) => void
  saveSystem:      () => void   // manual snapshot trigger for the CTA
  resetSystem:     () => void
}

export type BundleStore = BundleState & BundleActions
