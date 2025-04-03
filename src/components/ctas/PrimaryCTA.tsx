"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface PrimaryCTAProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  size?: "default" | "sm" | "lg" | "icon"
  fullWidth?: boolean
  icon?: ReactNode
  className?: string
}

export function PrimaryCTA({
  children,
  href,
  onClick,
  size = "default",
  fullWidth = false,
  icon = <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />,
  className = "",
}: PrimaryCTAProps) {
  return (
    <div
      className={`inline-block group relative bg-gradient-to-r from-miami-pink to-miami-teal p-px rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ${fullWidth ? "w-full" : ""}`}
    >
      <Button
        size={size}
        variant="default"
        onClick={onClick}
        className={`relative z-10 group-hover:-translate-y-0.5 transition-transform duration-300 ${size === "lg" ? "px-8 py-6 text-lg font-semibold" : ""} ${fullWidth ? "w-full" : ""} ${className}`}
        asChild={!!href}
      >
        {href ? (
          <a href={href}>
            <span>{children}</span>
            {icon}
          </a>
        ) : (
          <>
            <span>{children}</span>
            {icon}
          </>
        )}
      </Button>
    </div>
  )
}

