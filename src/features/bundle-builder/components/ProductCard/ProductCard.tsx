import { Badge, Thumbnail, PriceDisplay, Stepper }    from "@/components/ui"
import { VariantSelector }                             from "@/features/bundle-builder/components/VariantSelector/VariantSelector"
import { useBundleStore }                              from "@/features/bundle-builder/store/bundleStore"
import { useActiveVariantId, useIsProductSelected }    from "@/features/bundle-builder/store/selectors"
import type { Product }                                from "@/features/bundle-builder/types"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { id, name, description, image, discount, learnMoreUrl, variants } = product

  const activeVariantId = useActiveVariantId(id)
  const activeVariant   = variants.find(v => v.id === activeVariantId) ?? variants[0]
  const qty             = useBundleStore(s => s.quantities[activeVariantId] ?? 0)
  const increment       = useBundleStore(s => s.increment)
  const decrement       = useBundleStore(s => s.decrement)
  const isSelected      = useIsProductSelected(id)

  return (
    <article
      className={[
        "flex flex-col xl:flex-row gap-4 rounded-card bg-white p-3 transition-all duration-base",
        "border",
        isSelected
          ? "border-primary shadow-card-selected"
          : "border-gray-200 shadow-card hover:border-gray-300",
      ].join(" ")}
      aria-label={name}
    >
      <div className="relative flex justify-center items-center h-32 mb-2 mt-1">
        {discount && (
          <div className="absolute top-0 left-0.5 z-10">
            <Badge variant="info">Save {discount}</Badge>
          </div>
        )}
        <Thumbnail src={image} alt={name} size="lg" />
      </div>

      <div className="flex flex-col">
        <h3 className="text-xs font-semibold text-gray-900 leading-tight">{name}</h3>

        <p className="text-2xs text-gray-500 mt-0.5 leading-snug">
          {description}{" "}
          {learnMoreUrl && (
            <a
              href={learnMoreUrl}
              className="text-primary underline underline-offset-1 hover:text-primary-hover whitespace-nowrap"
              onClick={e => e.stopPropagation()}
            >
              Learn More
            </a>
          )}
        </p>

        <VariantSelector productId={id} variants={variants} />

        <div className="flex flex-wrap items-center justify-between mt-auto pt-3 ">
          <Stepper
            value={qty}
            onChange={next => next > qty ? increment(activeVariantId) : decrement(activeVariantId)}
            size="md"
          />
          <PriceDisplay
            price={activeVariant.price}
            oldPrice={activeVariant.oldPrice}
            size="md"
          />
        </div>
      </div>
    </article>
  )
}
