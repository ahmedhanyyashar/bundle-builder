import { useState, useEffect } from "react"
import { ReviewPanel }         from "@/features/bundle-builder/components/ReviewPanel/ReviewPanel"
import { useTotals }           from "@/features/bundle-builder/store/selectors"
import { formatPrice }         from "@/features/bundle-builder/utils/formatPrice"

function CartIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

export function MobileReviewDrawer() {
  const [open, setOpen]           = useState(false)
  const { activeTotal, savings }  = useTotals()

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  // Close on Escape
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [open])

  return (
    <>
      {/* ── Floating bar (always visible on mobile) ───────────────────────── */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-4 pb-4 pt-2 bg-gradient-to-t from-gray-100 via-gray-100/95 to-transparent">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="View your security system summary"
          className={[
            "w-full flex items-center justify-between gap-3",
            "bg-primary text-white rounded-card px-4 py-3.5 shadow-panel",
            "transition-transform duration-base active:scale-[0.98]",
          ].join(" ")}
        >
          <div className="flex items-center gap-2.5">
            <CartIcon />
            <span className="text-sm font-semibold">View my system</span>
          </div>
          <div className="flex items-center gap-2">
            {savings > 0 && (
              <span className="text-2xs bg-white/20 rounded px-1.5 py-0.5 font-medium">
                Save {formatPrice(savings)}
              </span>
            )}
            <span className="text-sm font-bold">{formatPrice(activeTotal)}</span>
          </div>
        </button>
      </div>

      {/* ── Backdrop ──────────────────────────────────────────────────────── */}
      <div
        className={[
          "lg:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-sm",
          "transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0 pointer-events-none",
        ].join(" ")}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* ── Drawer sheet ──────────────────────────────────────────────────── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Your security system"
        className={[
          "lg:hidden fixed bottom-0 inset-x-0 z-50",
          "flex flex-col rounded-t-2xl bg-gray-50 shadow-panel",
          "max-h-[90dvh] overflow-hidden",
          "transition-transform duration-300 ease-out",
          open ? "translate-y-0" : "translate-y-full",
        ].join(" ")}
      >
        {/* Drag handle + close */}
        <div className="flex flex-col items-center pt-3 pb-2 flex-shrink-0">
          <div className="w-10 h-1 bg-gray-300 rounded-full" aria-hidden="true" />
          <div className="w-full flex items-center justify-between px-4 mt-2">
            <h2 className="text-sm font-bold text-gray-900">Review</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close summary"
              className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
            >
              <ChevronDown />
            </button>
          </div>
        </div>

        {/* Scrollable review panel */}
        <div className="overflow-y-auto overscroll-contain flex-1 px-4 pb-6">
          <ReviewPanel />
        </div>
      </div>
    </>
  )
}
