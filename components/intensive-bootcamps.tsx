"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Clock, Users, Zap, CheckCircle } from "lucide-react"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const bootcamps = [
  {
    title: "LangChain Fundamentals Bootcamp",
    description: "Master the core concepts of LangChain and build your first production-ready AI agent.",
    date: "July 5, 2025",
    price: "$199",
    level: "Beginner-Intermediate",
    duration: "8 hours",
    image: IMAGES.langGraph1,
    features: [
      "Comprehensive introduction to LangChain architecture",
      "Hands-on labs with real-world examples",
      "Building and deploying your first agent",
      "Best practices for prompt engineering",
      "Certificate of completion",
    ],
  },
  {
    title: "LangGraph Advanced Workflows",
    description: "Create sophisticated multi-agent systems with directed graphs and persistent memory flows.",
    date: "July 12, 2025",
    price: "$249",
    level: "Intermediate-Advanced",
    duration: "8 hours",
    image: IMAGES.langGraph2,
    features: [
      "Advanced graph-based agent architectures",
      "Implementing persistent memory flows",
      "Multi-agent communication patterns",
      "Debugging and monitoring agent execution",
      "Certificate of completion",
    ],
  },
  {
    title: "Enterprise Agent Architecture",
    description: "Design scalable, secure, and maintainable AI agent systems for enterprise environments.",
    date: "July 19, 2025",
    price: "$299",
    level: "Advanced",
    duration: "8 hours",
    image: IMAGES.agentActions2,
    features: [
      "Enterprise-grade agent architecture patterns",
      "Security and compliance considerations",
      "Scaling agent systems for high throughput",
      "Integration with existing enterprise systems",
      "Certificate of completion",
    ],
  },
]

export function IntensiveBootcamps() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Intensive Bootcamps"
          subtitle="Deep-dive, full-day immersive experiences to master complex AI agent concepts"
        />

        <div className="mt-12 space-y-12">
          {bootcamps.map((bootcamp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative h-[400px] rounded-xl overflow-hidden shadow-xl">
                  <Image 
                    src={bootcamp.image} 
                    alt={bootcamp.title} 
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <Badge className="bg-miami-pink hover:bg-miami-pink mb-2">
                      <Calendar className="mr-1 h-3 w-3" /> {bootcamp.date}
                    </Badge>
                    <h3 className="text-2xl font-bold mb-2">{bootcamp.title}</h3>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center">
                        <Clock className="mr-1 h-4 w-4" /> {bootcamp.duration}
                      </span>
                      <span className="flex items-center">
                        <Users className="mr-1 h-4 w-4" /> {bootcamp.level}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{bootcamp.title}</h3>
                  <p className="text-gray-600 mb-4">{bootcamp.description}</p>
                  <div className="flex items-center gap-4 mb-6">
                    <Badge variant="outline" className="bg-miami-pink/5">
                      <Zap className="mr-1 h-3 w-3" /> Intensive Format
                    </Badge>
                    <span className="font-bold text-miami-pink text-xl">{bootcamp.price}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">What You'll Learn:</h4>
                  <ul className="space-y-2">
                    {bootcamp.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-miami-pink mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Button className="bg-miami-pink hover:bg-miami-pink/90 text-white">
                    Register Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
} 