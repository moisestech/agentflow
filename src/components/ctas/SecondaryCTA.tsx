"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"

interface SecondaryCTAProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  size?: "default" | "sm" | "lg" | "icon"
  variant?: "outline" | "link" | "ghost"
  fullWidth?: boolean
  className?: string
}

export function SecondaryCTA({
  children,
  href,
  onClick,
  size = "default",
  variant = "outline",
  fullWidth = false,
  className = "",
}: SecondaryCTAProps) {
  return (
    <Button
      size={size}
      variant={variant}
      onClick={onClick}
      className={`${size === "lg" ? "px-8 py-6 text-lg" : ""} ${fullWidth ? "w-full" : ""} ${className}`}
      asChild={!!href}
    >
      {href ? <a href={href}>{children}</a> : <>{children}</>}
    </Button>
  )
}

