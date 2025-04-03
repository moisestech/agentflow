import type React from "react"

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  background?: "white" | "light" | "gradient" | "accent"
}

export function Section({ children, className = "", id, background = "white" }: SectionProps) {
  const getBgClass = () => {
    switch (background) {
      case "light":
        return "bg-gray-50 text-gray-900"
      case "gradient":
        return "bg-gradient-to-b from-white to-gray-50 text-gray-900"
      case "accent":
        return "bg-miami-pink/5 border-y border-miami-pink/10 text-gray-900"
      default:
        return "bg-white text-gray-900"
    }
  }

  return (
    <section id={id} className={`py-20 ${getBgClass()} ${className}`}>
      {children}
    </section>
  )
}

