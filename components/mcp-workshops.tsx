"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Code, Zap, Users } from "lucide-react"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const workshops = [
  {
    title: "MCP Fundamentals",
    description: "Learn the core concepts of Model Context Protocol and how it differs from traditional APIs.",
    icon: <BookOpen className="h-8 w-8 text-miami-pink" />,
    duration: "2 hours",
    level: "Beginner",
  },
  {
    title: "Building MCP Servers",
    description: "Create your own MCP servers to expose tools, resources, and prompts to AI applications.",
    icon: <Code className="h-8 w-8 text-miami-pink" />,
    duration: "4 hours",
    level: "Intermediate",
  },
  {
    title: "Advanced MCP Patterns",
    description: "Explore advanced patterns for creating sophisticated MCP implementations for production use.",
    icon: <Zap className="h-8 w-8 text-miami-pink" />,
    duration: "3 hours",
    level: "Advanced",
  },
  {
    title: "MCP Client Integration",
    description: "Learn how to integrate MCP clients into your AI applications for dynamic capability discovery.",
    icon: <Users className="h-8 w-8 text-miami-pink" />,
    duration: "3 hours",
    level: "Intermediate",
  },
]

export function MCPWorkshops() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="MCP Workshops & Resources"
          subtitle="Master Model Context Protocol with our specialized training"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
          <div className="space-y-8">
            <div className="prose prose-lg">
              <p>
                Our MCP workshops provide hands-on training to help you understand and implement 
                Model Context Protocol in your AI applications. From fundamentals to advanced patterns, 
                our curriculum covers everything you need to leverage MCP effectively.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workshops.map((workshop, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full border border-gray-200 hover:border-miami-pink/50 transition-colors">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="mb-4">{workshop.icon}</div>
                      <h3 className="text-xl font-semibold mb-2 text-gray-900">{workshop.title}</h3>
                      <p className="text-gray-600 mb-4 flex-grow">{workshop.description}</p>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>{workshop.duration}</span>
                        <span>{workshop.level}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="pt-4">
              <Button className="bg-miami-pink hover:bg-miami-pink/90 text-white">
                View Workshop Schedule
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <motion.div
            className="relative h-[600px] rounded-xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Image 
              src={IMAGES.aiIcon} 
              alt="MCP Workshops" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Comprehensive MCP Training</h3>
              <p>From theory to implementation, our workshops cover everything you need to know about MCP</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">Hands-on Labs</span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">Real-world Examples</span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">Expert Instructors</span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">Certificate of Completion</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 