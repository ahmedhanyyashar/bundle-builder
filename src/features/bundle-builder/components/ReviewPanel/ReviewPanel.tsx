import { useState }                               from "react"
import { ReviewLineItem }                         from "@/features/bundle-builder/components/ReviewLineItem/ReviewLineItem"
import { Button, Divider, PriceDisplay, Thumbnail }          from "@/components/ui"
import { useReviewSections, useTotals }           from "@/features/bundle-builder/store/selectors"
import { useBundleStore }                         from "@/features/bundle-builder/store/bundleStore"
import { formatPrice, financingLabel }            from "@/features/bundle-builder/utils/formatPrice"
import productsData                               from "@/data/products.json"
import type { Category }                          from "@/features/bundle-builder/types"

const shipping = productsData.shipping

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="text-2xs font-semibold uppercase tracking-widest text-gray-400 pt-3 pb-1">
      {label}
    </p>
  )
}

const CATEGORY_COLORS: Record<Category, string> = {
  cameras:     "bg-blue-50   text-blue-600",
  sensors:     "bg-violet-50 text-violet-600",
  accessories: "bg-gray-100  text-gray-600",
  plan:        "bg-indigo-50 text-indigo-600",
}

function CategoryDot({ category }: { category: Category }) {
  return <span className={`inline-block w-1.5 h-1.5 rounded-full ${CATEGORY_COLORS[category]}`} />
}

function EmptyState() {
  return (
    <div className="py-8 text-center">
      <p className="text-sm text-gray-400">
        Your system is empty — start by adding cameras above.
      </p>
    </div>
  )
}

function GuaranteeBadge() {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="flex-shrink-0">
        <Thumbnail src="/warranty.png" size="lg" alt="Wyze satisfaction guarantee - 100%" />
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-800">30-day hassle-free returns</p>
        <p className="text-2xs text-gray-500 mt-0.5 leading-snug">
          If you're not totally in love with the product, we will refund you 100%.
        </p>
      </div>
    </div>
    
  )
}

function ShippingRow() {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-2">
        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
        </svg>
        <span className="text-xs text-gray-600">{shipping.label}</span>
      </div>
      <PriceDisplay
        price={shipping.price}
        oldPrice={shipping.oldPrice > shipping.price ? shipping.oldPrice : undefined}
        isFree={shipping.isFree}
        size="sm"
      />
    </div>
  )
}

function SaveToast({ visible }: { visible: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none",
        "bg-gray-900 text-white text-xs font-medium px-4 py-2.5 rounded-lg shadow-panel",
        "transition-all duration-300",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
      ].join(" ")}
    >
      ✓ System saved — we'll restore it when you return.
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export function ReviewPanel() {
  const sections   = useReviewSections()
  const totals     = useTotals()
  const saveSystem = useBundleStore(s => s.saveSystem)

  const [toastVisible, setToastVisible] = useState(false)
  const [saved, setSaved]               = useState(false)

  const hasItems  = sections.some(s => s.items.length > 0)
  const financing = financingLabel(totals.activeTotal)

  function handleSave() {
    saveSystem()
    setSaved(true)
    setToastVisible(true)
    setTimeout(() => {
      setToastVisible(false)
      setSaved(false)
    }, 3000)
  }

  function handleCheckout() {
    alert("Order placed! Thank you for building your Wyze security system.")
  }

  return (
    <>
      <div className="bg-white rounded-card border border-gray-200 shadow-panel p-4">
        {/* Header */}
        <div className="pb-3">
          <h2 className="text-base font-bold text-gray-900">Your security system</h2>
          <p className="text-2xs text-gray-500 mt-0.5 leading-snug">
            Review your personalized protection system designed to keep what matters most safe.
          </p>
        </div>

        <Divider />

        {/* Line items */}
        {!hasItems ? <EmptyState /> : (
          <div>
            {sections.map(section => (
              <div key={section.category}>
                <div className="flex items-center gap-1.5">
                  <CategoryDot category={section.category} />
                  <SectionLabel label={section.label} />
                </div>
                {section.items.map((item, i) => (
                  <ReviewLineItem
                    key={item.variantId}
                    item={item}
                    showDivider={i < section.items.length - 1}
                  />
                ))}
              </div>
            ))}
          </div>
        )}

        <Divider className="mt-2" />

        {/* Shipping */}
        <ShippingRow />

        <Divider />

        {/* Guarantee */}
        <GuaranteeBadge />

        <Divider />

        {/* Financing + total */}
        <div className="flex items-center justify-between py-3 gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary-light text-primary text-2xs font-semibold whitespace-nowrap">
            {financing}
          </span>
          <div className="flex items-baseline gap-1.5 flex-shrink-0">
            {totals.savings > 0 && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(totals.compareTotal)}
              </span>
            )}
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(totals.activeTotal)}
            </span>
          </div>
        </div>

        {/* Savings callout */}
        {totals.savings > 0 && (
          <p className="text-2xs text-success font-semibold text-center -mt-1 mb-3">
            Congrats! You're saving {formatPrice(totals.savings)} on your security bundle!
          </p>
        )}

        {/* CTA */}
        <Button variant="primary" size="lg" fullWidth onClick={handleCheckout} disabled={!hasItems}>
          Checkout
        </Button>

        {/* Save link */}
        <div className="flex justify-center mt-3">
          <button
            type="button"
            onClick={handleSave}
            className="text-2xs text-gray-500 underline underline-offset-2 hover:text-gray-700 transition-colors duration-base"
            disabled={saved}
          >
            {saved ? "✓ Saved" : "Save my system for later"}
          </button>
        </div>
      </div>

      <SaveToast visible={toastVisible} />
    </>
  )
}
