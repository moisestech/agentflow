import type { ReactNode } from "react"

interface GridProps {
  children: ReactNode
  cols?: 1 | 2 | 3 | 4
  gap?: "sm" | "md" | "lg"
  className?: string
}

export function Grid({ children, cols = 2, gap = "md", className = "" }: GridProps) {
  const getColsClass = () => {
    switch (cols) {
      case 1:
        return "grid-cols-1"
      case 2:
        return "grid-cols-1 md:grid-cols-2"
      case 3:
        return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      case 4:
        return "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      default:
        return "grid-cols-1 md:grid-cols-2"
    }
  }

  const getGapClass = () => {
    switch (gap) {
      case "sm":
        return "gap-4"
      case "md":
        return "gap-8"
      case "lg":
        return "gap-12"
      default:
        return "gap-8"
    }
  }

  return <div className={`grid ${getColsClass()} ${getGapClass()} ${className}`}>{children}</div>
}

