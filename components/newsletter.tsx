"use client"

import { motion } from "framer-motion"
import { Mail } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Newsletter() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-miami-pink/10 mb-6">
            <Mail className="h-8 w-8 text-miami-pink" />
          </div>

          <SectionHeading
            title="Join Our Newsletter"
            subtitle="Be the first to get updates, resources, and discounts."
          />

          <div className="mt-8">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input type="email" placeholder="you@example.com" className="h-12" />
              <Button className="h-12 px-8">Subscribe</Button>
            </div>
            <p className="text-sm text-muted-foreground mt-3">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

