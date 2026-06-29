import { useMemo }        from "react"
import productsData       from "@/data/products.json"
import { useBundleStore } from "@/features/bundle-builder/store/bundleStore"
import { groupByCategory } from "@/features/bundle-builder/utils/groupByCategory"
import type { Product, Variant, ReviewItem, ReviewSection, StepId, Category } from "@/features/bundle-builder/types"

// ─── Static data (module-level, never changes) ────────────────────────────────

const products: Product[] = productsData.products as Product[]

const allVariants: Array<{ variant: Variant; product: Product }> =
  products.flatMap(p => p.variants.map(v => ({ variant: v, product: p })))

const variantLookup = new Map(
  allVariants.map(({ variant, product }) => [variant.id, { variant, product }])
)

const productLookup = new Map(products.map(p => [p.id, p]))

export function getProduct(productId: string): Product | undefined {
  return productLookup.get(productId)
}

export function getVariant(variantId: string) {
  return variantLookup.get(variantId)
}

export function getProductsByStep(stepId: StepId): Product[] {
  return products.filter(p => p.stepId === stepId)
}

// ─── Reactive selectors ───────────────────────────────────────────────────────

export function useActiveVariantId(productId: string): string {
  // Returns a string — primitive, no caching needed
  return useBundleStore(s => {
    const active = s.activeVariants[productId]
    if (active) return active
    return productLookup.get(productId)?.variants[0]?.id ?? productId
  })
}

export function useVariantQty(variantId: string): number {
  // Returns a number — primitive, safe
  return useBundleStore(s => s.quantities[variantId] ?? 0)
}

export function useStepSelectedCount(stepId: StepId): number {
  // Returns a number — primitive, safe
  return useBundleStore(s =>
    getProductsByStep(stepId)
      .flatMap(p => p.variants)
      .reduce((sum, v) => sum + (s.quantities[v.id] ?? 0), 0)
  )
}

export function useIsProductSelected(productId: string): boolean {
  // Returns a boolean — primitive, safe
  return useBundleStore(s => {
    const product = productLookup.get(productId)
    if (!product) return false
    return product.variants.some(v => (s.quantities[v.id] ?? 0) > 0)
  })
}

export function useReviewSections(): ReviewSection[] {
  // quantities reference only changes when a qty actually changes (Zustand
  // creates a new object on every set). useMemo recomputes only then.
  const quantities = useBundleStore(s => s.quantities)

  return useMemo(() => {
    const items: ReviewItem[] = []

    for (const [variantId, qty] of Object.entries(quantities)) {
      if (qty <= 0) continue
      const entry = variantLookup.get(variantId)
      if (!entry) continue
      const { variant, product } = entry
      items.push({
        variantId,
        productId:    product.id,
        productName:  product.name,
        variantLabel: product.variants.length > 1 ? variant.label : "",
        image:        product.image,
        price:        variant.price,
        oldPrice: variant.oldPrice,
        qty,
        category:     product.category as Category,
        isFree:       variant.price === 0,
      })
    }

    return groupByCategory(items)
  }, [quantities])
}

export function useTotals(): { activeTotal: number; compareTotal: number; savings: number } {
  // Same pattern — extract primitive, compute with useMemo
  const quantities = useBundleStore(s => s.quantities)

  return useMemo(() => {
    let activeTotal  = 0
    let compareTotal = 0

    for (const [variantId, qty] of Object.entries(quantities)) {
      if (qty <= 0) continue
      const entry = variantLookup.get(variantId)
      if (!entry) continue
      activeTotal  += entry.variant.price        * qty
      compareTotal += entry.variant.oldPrice * qty
    }

    return { activeTotal, compareTotal, savings: Math.max(0, compareTotal - activeTotal) }
  }, [quantities])
}