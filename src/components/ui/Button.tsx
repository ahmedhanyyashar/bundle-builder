import { type ButtonHTMLAttributes } from "react"

type Variant = "primary" | "ghost" | "text"
type Size    = "sm" | "md" | "lg"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:   Variant
  size?:      Size
  fullWidth?: boolean
}

const BASE = "inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-40 disabled:pointer-events-none"

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-hover active:bg-primary-hover",
  ghost:   "border border-gray-200 text-gray-700 hover:bg-gray-50 active:bg-gray-100",
  text:    "text-primary underline underline-offset-2 hover:text-primary-hover",
}

const SIZES: Record<Size, string> = {
  sm: "text-xs  px-3 py-1.5 gap-1.5",
  md: "text-sm  px-4 py-2.5 gap-2",
  lg: "text-sm  px-6 py-3.5 gap-2",
}

export function Button({
  variant   = "primary",
  size      = "md",
  fullWidth = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[BASE, VARIANTS[variant], SIZES[size], fullWidth ? "w-full" : "", className].join(" ")}
      {...props}
    >
      {children}
    </button>
  )
}
