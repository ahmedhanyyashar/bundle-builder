import { formatPrice } from "@/features/bundle-builder/utils/formatPrice"

interface PriceDisplayProps {
  price:         number
  oldPrice?: number
  unit?:         string
  isFree?:       boolean
  size?:         "sm" | "md" | "lg"
  className?:    string
}

const SIZE_CONFIG = {
  sm: { compare: "text-xs",  active: "text-xs  font-semibold" },
  md: { compare: "text-xs",  active: "text-sm  font-semibold" },
  lg: { compare: "text-sm",  active: "text-base font-bold"    },
}

export function PriceDisplay({
  price,
  oldPrice,
  unit,
  isFree    = false,
  size      = "md",
  className = "",
}: PriceDisplayProps) {
  const cfg         = SIZE_CONFIG[size]
  const hasDiscount = oldPrice !== undefined && oldPrice > price

  return (
    <div className={`inline-flex items-baseline gap-1 ${className}`}>
      {hasDiscount && (
        <span className={`line-through text-gray-400 ${cfg.compare}`}>
          {formatPrice(oldPrice!, unit)}
        </span>
      )}
      {isFree ? (
        <span className={`text-success font-bold ${cfg.active}`}>FREE</span>
      ) : (
        <span className={`text-primary ${cfg.active}`}>
          {formatPrice(price, unit)}
        </span>
      )}
    </div>
  )
}
