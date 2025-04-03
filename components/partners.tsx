"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import Image from "next/image"

export function Partners() {
  const partners = [
    { name: "OpenAI", logo: "/placeholder.svg?height=60&width=120" },
    { name: "LangChain", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Anthropic", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Pinecone", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Vercel", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Hugging Face", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Weights & Biases", logo: "/placeholder.svg?height=60&width=120" },
    { name: "Cohere", logo: "/placeholder.svg?height=60&width=120" },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Programs Co-created With AI Industry Leaders"
          subtitle="Learn from curriculum developed in partnership with the top companies in AI"
        />

        <motion.div
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300"
            >
              <Image
                src={partner.logo || "/placeholder.svg"}
                alt={partner.name}
                width={120}
                height={60}
                className="max-h-12 w-auto object-contain"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

