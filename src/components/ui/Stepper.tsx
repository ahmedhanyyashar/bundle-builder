type Size = "sm" | "md"

interface StepperProps {
  value:     number
  onChange:  (next: number) => void
  min?:      number
  max?:      number
  disabled?: boolean
  size?:     Size
}

const SIZE_CONFIG: Record<Size, {
  btn:     string
  count:   string
  icon:    string
}> = {
  sm: {
    btn:   "w-5 h-5 text-sm",
    count: "w-6 text-xs",
    icon:  "text-sm",
  },
  md: {
    btn:   "w-7 h-7 text-base",
    count: "w-8 text-sm",
    icon:  "text-base",
  },
}

export function Stepper({
  value,
  onChange,
  min      = 0,
  max      = 99,
  disabled = false,
  size     = "md",
}: StepperProps) {
  const cfg         = SIZE_CONFIG[size]
  const atMin       = value <= min
  const atMax       = value >= max
  const isDisabled  = disabled

  const btnBase = [
    "inline-flex items-center justify-center rounded-full border font-medium",
    "transition-colors duration-base select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
    cfg.btn,
  ].join(" ")

  return (
    <div className={`inline-flex items-center gap-0.5 ${isDisabled ? "opacity-40 pointer-events-none" : ""}`}>
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        disabled={atMin || isDisabled}
        className={[
          btnBase,
          atMin
            ? "border-gray-200 text-gray-300 cursor-not-allowed"
            : "border-gray-300 text-gray-600 hover:border-primary hover:text-primary active:bg-primary-light",
        ].join(" ")}
      >
        <span className={cfg.icon}>−</span>
      </button>

      <span
        className={`text-center font-semibold text-gray-800 tabular-nums ${cfg.count}`}
        aria-live="polite"
        aria-label={`Quantity: ${value}`}
      >
        {value}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        disabled={atMax || isDisabled}
        className={[
          btnBase,
          atMax
            ? "border-gray-200 text-gray-300 cursor-not-allowed"
            : "border-gray-300 text-gray-600 hover:border-primary hover:text-primary active:bg-primary-light",
        ].join(" ")}
      >
        <span className={cfg.icon}>+</span>
      </button>
    </div>
  )
}
