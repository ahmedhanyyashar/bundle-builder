import { Thumbnail, PriceDisplay, Stepper, Divider } from "@/components/ui"
import { useBundleStore }                             from "@/features/bundle-builder/store/bundleStore"
import type { ReviewItem }                            from "@/features/bundle-builder/types"

interface ReviewLineItemProps {
  item:         ReviewItem
  showDivider?: boolean
}

export function ReviewLineItem({ item, showDivider = true }: ReviewLineItemProps) {
  const { variantId, productName, variantLabel, image, price, oldPrice, qty, isFree } = item

  const increment = useBundleStore(s => s.increment)
  const decrement = useBundleStore(s => s.decrement)

  const displayName = variantLabel ? `${productName} – ${variantLabel}` : productName

  return (
    <>
      <div className="flex items-center gap-2 py-2">
        <Thumbnail src={image} alt={productName} size="sm" className="flex-shrink-0" />

        <span className="flex-1 text-xs text-gray-700 leading-snug min-w-0">
          {displayName}
        </span>

        <Stepper
          value={qty}
          onChange={next => next > qty ? increment(variantId) : decrement(variantId)}
          size="sm"
        />

        <PriceDisplay
          price={price}
          oldPrice={oldPrice > price ? oldPrice : undefined}
          isFree={isFree}
          size="sm"
          className="ml-1 flex-shrink-0"
        />
      </div>

      {showDivider && <Divider />}
    </>
  )
}
