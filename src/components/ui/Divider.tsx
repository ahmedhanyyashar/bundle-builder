interface DividerProps {
  className?: string
}

export function Divider({ className = "" }: DividerProps) {
  return <hr className={`border-t border-gray-100 ${className}`} />
}
