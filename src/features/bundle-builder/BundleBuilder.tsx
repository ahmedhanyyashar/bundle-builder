import { AccordionStep } from "@/features/bundle-builder/components/AccordionStep/AccordionStep"
import { ReviewPanel }   from "@/features/bundle-builder/components/ReviewPanel/ReviewPanel"
import { MobileReviewDrawer } from "@/features/bundle-builder/components/ReviewPanel/MobileReviewDrawer"
import type { StepId }   from "@/features/bundle-builder/types"

const STEPS: StepId[] = [1, 2, 3, 4]

export function BundleBuilder() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <h1 className="text-sm font-bold text-gray-900 tracking-tight">Build your security system</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 pb-32 lg:pb-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* Builder — left column */}
          <div className="flex-1 min-w-0 space-y-2 w-full">
            {STEPS.map(id => <AccordionStep key={id} stepId={id} />)}
          </div>

          {/* Review panel — right column, desktop only */}
          <aside className="hidden lg:block w-80 xl:w-96 flex-shrink-0 sticky top-6">
            <ReviewPanel />
          </aside>

        </div>
      </main>

      {/* Mobile: floating bar + bottom sheet drawer */}
      <MobileReviewDrawer />
    </div>
  )
}
