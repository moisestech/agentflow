"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import BackgroundPaths from "@/src/components/ui/background-paths"
import { Container } from "@/src/components/layout/Container"

interface HeroProps {
  title: string | ReactNode
  subtitle: string
  badge?: string
  primaryCTA?: {
    text: string
    href: string
  }
  secondaryCTA?: {
    text: string
    href: string
  }
  showBackground?: boolean
  children?: ReactNode
}

export function Hero({
  title,
  subtitle,
  badge = "The Future of AI Development",
  primaryCTA,
  secondaryCTA,
  showBackground = true,
  children,
}: HeroProps) {
  return (
    <div className="relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Interactive background */}
      {showBackground && <BackgroundPaths />}

      {/* Background elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-miami-pink/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-miami-teal/10 rounded-full blur-3xl" />

      <Container className="py-24 relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {badge && (
            <motion.div
              className="inline-block mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-miami-pink/10 text-miami-pink">
                <Sparkles className="mr-1 h-4 w-4" />
                {badge}
              </span>
            </motion.div>
          )}

          {typeof title === "string" ? (
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {title}
            </motion.h1>
          ) : (
            title
          )}

          <motion.p
            className="text-xl md:text-2xl mb-8 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            {subtitle}
          </motion.p>

          {(primaryCTA || secondaryCTA) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              {primaryCTA && (
                <div className="inline-block group relative bg-gradient-to-r from-miami-pink to-miami-teal p-px rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <Button
                    size="lg"
                    variant="default"
                    className="relative z-10 px-8 py-6 text-lg font-semibold group-hover:-translate-y-0.5 transition-transform duration-300"
                  >
                    <span>{primaryCTA.text}</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              )}

              {secondaryCTA && (
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                  {secondaryCTA.text}
                </Button>
              )}
            </motion.div>
          )}

          {children}
        </motion.div>
      </Container>
    </div>
  )
}

