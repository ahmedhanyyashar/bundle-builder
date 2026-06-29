interface ChipProps {
  label:    string
  color:   string   // hex color string
  active:   boolean
  onClick:  () => void
}

export function Chip({ label, color, active, onClick }: ChipProps) {
  const isWhite = color.toLowerCase() === "#ffffff"

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={[
        "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-chip border text-2xs font-medium",
        "transition-all duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
        active
          ? "border-primary bg-primary-light text-primary"
          : "border-gray-200 text-gray-600 hover:border-gray-400",
      ].join(" ")}
    >
      {/* color circle */}
      <span
        className={[
          "inline-block w-3 h-3 rounded-full flex-shrink-0",
          isWhite ? "border border-gray-300" : "",
        ].join(" ")}
        style={{ backgroundColor: color }}
      />
      <span>{label}</span>
    </button>
  )
}
