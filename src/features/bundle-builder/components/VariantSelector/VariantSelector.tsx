import { Chip }                from "@/components/ui"
import { useBundleStore }      from "@/features/bundle-builder/store/bundleStore"
import { useActiveVariantId }  from "@/features/bundle-builder/store/selectors"
import type { Variant }        from "@/features/bundle-builder/types"

interface VariantSelectorProps {
  productId: string
  variants:  Variant[]
}

export function VariantSelector({ productId, variants }: VariantSelectorProps) {
  const activeVariantId  = useActiveVariantId(productId)
  const setActiveVariant = useBundleStore(s => s.setActiveVariant)

  if (variants.length <= 1 && variants[0]?.label === "") return null

  return (
    <div className="flex flex-wrap gap-1 mt-2" role="group" aria-label="Color options">
      {variants.map(v => (
        <Chip
          key={v.id}
          label={v.label}
          color={v.color}
          active={v.id === activeVariantId}
          onClick={() => setActiveVariant(productId, v.id)}
        />
      ))}
    </div>
  )
}
