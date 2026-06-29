import type { ReviewItem, ReviewSection, Category } from "@/features/bundle-builder/types"

const CATEGORY_ORDER: Category[] = ["cameras", "sensors", "accessories", "plan"]

const CATEGORY_LABELS: Record<Category, string> = {
  cameras:     "Cameras",
  sensors:     "Sensors",
  accessories: "Accessories",
  plan:        "Plan",
}

export function groupByCategory(items: ReviewItem[]): ReviewSection[] {
  const map = new Map<Category, ReviewItem[]>()
  for (const item of items) {
    const existing = map.get(item.category) ?? []
    map.set(item.category, [...existing, item])
  }
  return CATEGORY_ORDER
    .filter(cat => map.has(cat))
    .map(cat => ({ category: cat, label: CATEGORY_LABELS[cat], items: map.get(cat)! }))
}
