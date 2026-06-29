import { ProductCard }        from "@/features/bundle-builder/components/ProductCard/ProductCard"
import { getProductsByStep }  from "@/features/bundle-builder/store/selectors"
import type { StepId }        from "@/features/bundle-builder/types"

interface ProductGridProps {
  stepId: StepId
}

export function ProductGrid({ stepId }: ProductGridProps) {
  const products = getProductsByStep(stepId)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
