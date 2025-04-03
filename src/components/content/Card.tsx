"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { Card as UICard, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap } from "lucide-react"

interface CardProps {
  children: ReactNode
  className?: string
  header?: ReactNode
  footer?: ReactNode
  popular?: boolean
  isHoverable?: boolean
}

export function Card({ children, className = "", header, footer, popular = false, isHoverable = true }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <UICard
        className={`h-full ${isHoverable ? "card-hover" : ""} ${popular ? "border-miami-pink shadow-md relative" : ""} ${className}`}
      >
        {popular && (
          <div className="absolute -top-3 left-0 right-0 flex justify-center">
            <Badge className="bg-miami-pink hover:bg-miami-pink">
              <Zap className="mr-1 h-3 w-3" /> Most Popular
            </Badge>
          </div>
        )}

        {header && <CardHeader className={`${popular ? "pt-8" : ""}`}>{header}</CardHeader>}
        <CardContent className={`${!header ? (popular ? "pt-8" : "") : ""}`}>{children}</CardContent>
        {footer && <CardFooter>{footer}</CardFooter>}
      </UICard>
    </motion.div>
  )
}

