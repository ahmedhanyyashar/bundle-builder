type Variant = "danger" | "info" | "success"

interface BadgeProps {
  children: React.ReactNode
  variant?: Variant
  className?: string
}

const VARIANTS: Record<Variant, string> = {
  info:     "bg-primary text-white",
  success:  "bg-success-light text-success",
  danger: "bg-danger text-white",
}

export function Badge({ children, variant = "danger", className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center px-1.5 py-0.5 rounded-full text-2xs font-normal tracking-wide",
        VARIANTS[variant],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  )
}
