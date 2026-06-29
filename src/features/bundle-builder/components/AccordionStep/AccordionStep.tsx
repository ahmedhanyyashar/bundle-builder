import { useRef, useEffect }  from "react"
import { StepHeader }         from "@/features/bundle-builder/components/StepHeader/StepHeader"
import { ProductGrid }        from "@/features/bundle-builder/components/ProductGrid/ProductGrid"
import { Button }             from "@/components/ui"
import { useBundleStore }     from "@/features/bundle-builder/store/bundleStore"
import type { StepId }        from "@/features/bundle-builder/types"

const NEXT_LABELS: Partial<Record<StepId, string>> = {
  1: "Next: Choose your plan",
  2: "Next: Choose your sensors",
  3: "Next: Add extra protection",
}

export function AccordionStep({ stepId }: { stepId: StepId }) {
  const openStep    = useBundleStore(s => s.openStep)
  const setOpenStep = useBundleStore(s => s.setOpenStep)
  const isOpen      = openStep === stepId
  const nextLabel   = NEXT_LABELS[stepId]
  const stepRef     = useRef<HTMLDivElement>(null)

  const gridStyle: React.CSSProperties = {
    display:             "grid",
    gridTemplateRows:    isOpen ? "1fr" : "0fr",
    transition:          "grid-template-rows 240ms cubic-bezier(0.4, 0, 0.2, 1)",
  }

  useEffect(() => {
    if (isOpen && stepRef.current) {
      setTimeout(() => {
        stepRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
      }, 60)
    }
  }, [isOpen])

  return (
    <div
      ref={stepRef}
      className={[
        "rounded-card border bg-white overflow-hidden",
        isOpen ? "border-gray-200 shadow-card" : "border-gray-200",
      ].join(" ")}
    >
      <StepHeader
        stepId={stepId}
        isOpen={isOpen}
        onClick={() => setOpenStep(isOpen ? 0 as StepId : stepId)}
      />

      <div style={gridStyle} aria-hidden={!isOpen}>
        <div className="overflow-hidden">
          <div className="px-4 pb-4 pt-1 space-y-4">
            <ProductGrid stepId={stepId} />
            {nextLabel && (
              <div className="flex justify-center pt-1">
                <Button
                  variant="ghost"
                  size="md"
                  onClick={() => setOpenStep((stepId + 1) as StepId)}
                >
                  {nextLabel}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
