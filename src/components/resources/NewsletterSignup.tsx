"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mail, ArrowRight } from "lucide-react"

interface NewsletterSignupProps {
  title?: string
  description?: string
  benefits?: string[]
  buttonText?: string
  showIcon?: boolean
}

export function NewsletterSignup({
  title = "Join Our Newsletter",
  description = "Get weekly insights, tutorials, and industry news about AI agents.",
  benefits,
  buttonText = "Subscribe",
  showIcon = true,
}: NewsletterSignupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden border-none shadow-lg">
        <CardContent className="p-0">
          <div className="bg-miami-pink/10 p-6">
            {showIcon && (
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-white rounded-full">
                  <Mail className="h-6 w-6 text-miami-pink" />
                </div>
              </div>
            )}

            <h2 className="text-2xl font-bold text-center mb-2">{title}</h2>
            <p className="text-center mb-6">{description}</p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Input type="email" placeholder="you@example.com" className="h-12 bg-white" />
              <Button className="h-12 whitespace-nowrap">{buttonText}</Button>
            </div>

            <p className="text-xs mt-3 text-center text-muted-foreground">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>

          {benefits && benefits.length > 0 && (
            <div className="p-6">
              <h3 className="font-medium mb-3">What you'll receive:</h3>
              <ul className="space-y-2">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <ArrowRight className="h-4 w-4 text-miami-pink mr-2 mt-1" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

