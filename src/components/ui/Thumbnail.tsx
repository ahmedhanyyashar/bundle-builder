import { useState } from "react"

type ThumbnailSize = "sm" | "md" | "lg"

interface ThumbnailProps {
  src:       string
  alt:       string
  size?:     ThumbnailSize
  className?: string
}

const SIZE_CLASSES: Record<ThumbnailSize, string> = {
  sm: "w-10 h-10",
  md: "w-14 h-14",
  lg: "w-28 h-28",
}

// Simple camera icon as fallback SVG
function FallbackIcon({ className }: { className: string }) {
  return (
    <div className={`${className} flex items-center justify-center bg-white rounded`}>
      <svg
        className="w-1/2 h-1/2 text-gray-300"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    </div>
  )
}

export function Thumbnail({ src, alt, size = "md", className = "" }: ThumbnailProps) {
  const [errored, setErrored] = useState(false)
  const sizeClass = SIZE_CLASSES[size]

  if (errored || !src) {
    return <FallbackIcon className={`${sizeClass} ${className}`} />
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setErrored(true)}
      className={[
        sizeClass,
        "object-contain flex-shrink-0",
        className,
      ].join(" ")}
    />
  )
}
