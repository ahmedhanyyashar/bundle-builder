import { useStepSelectedCount } from "@/features/bundle-builder/store/selectors"
import type { StepId }          from "@/features/bundle-builder/types"

function CameraIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <circle cx="12" cy="13" r="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )
}
function SensorIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  )
}
function ProtectionIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  )
}

const STEP_CONFIG: Record<StepId, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  1: { label: "Choose your cameras",  icon: CameraIcon     },
  2: { label: "Choose your plan",     icon: ShieldIcon     },
  3: { label: "Choose your sensors",  icon: SensorIcon     },
  4: { label: "Add extra protection", icon: ProtectionIcon },
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

interface StepHeaderProps {
  stepId:  StepId
  isOpen:  boolean
  onClick: () => void
}

export function StepHeader({ stepId, isOpen, onClick }: StepHeaderProps) {
  const { label, icon: Icon } = STEP_CONFIG[stepId]
  const selectedCount         = useStepSelectedCount(stepId)

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      className={[
        "w-full flex items-center gap-3 px-4 py-3.5",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
        "transition-colors duration-base",
        isOpen ? "" : "hover:bg-gray-50",
      ].join(" ")}
    >
      <span className="text-2xs font-semibold uppercase tracking-widest text-gray-400 w-18 flex-shrink-0 text-left">
        Step {stepId} of 4
      </span>
      <Icon className="w-5 h-5 text-gray-500 flex-shrink-0" />
      <span className="flex-1 text-left text-sm font-semibold text-gray-800">{label}</span>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {isOpen && selectedCount > 0 && (
          <span className="text-xs font-medium text-primary">{selectedCount} selected</span>
        )}
        <Chevron open={isOpen} />
      </div>
    </button>
  )
}
