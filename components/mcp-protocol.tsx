"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Link, Server, Cpu } from "lucide-react"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const mcpFeatures = [
  {
    title: "Standardized Connection",
    description: "MCP provides a standardized way for AI applications to connect to different data sources and tools, similar to how USB-C standardizes device connections.",
    icon: <Link className="h-8 w-8 text-miami-pink" />,
  },
  {
    title: "Dynamic Capability Exchange",
    description: "Unlike traditional APIs, MCP allows for dynamic capability discovery and adaptation without requiring client code changes when server capabilities evolve.",
    icon: <Server className="h-8 w-8 text-miami-pink" />,
  },
  {
    title: "Flexible Architecture",
    description: "MCP follows a client-server architecture where a host application can connect to multiple servers, enabling modular and extensible AI systems.",
    icon: <Cpu className="h-8 w-8 text-miami-pink" />,
  },
]

export function MCPProtocol() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Model Context Protocol (MCP)"
          subtitle="The standardized connection protocol for AI applications"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
          <motion.div
            className="relative h-[500px] rounded-xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Image 
              src={IMAGES.buildingBlocks} 
              alt="MCP Building Blocks" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl font-bold mb-2">The Future of AI Integration</h3>
              <p>Connect your AI applications to any data source or tool with a standardized protocol</p>
            </div>
          </motion.div>

          <div className="space-y-8">
            <div className="prose prose-lg">
              <p>
                Model Context Protocol (MCP) is revolutionizing how AI applications connect to external tools and data sources. 
                Unlike traditional APIs that require hardcoded parameters and frequent updates, MCP provides a dynamic, 
                flexible approach to AI system integration.
              </p>
            </div>

            <div className="space-y-6">
              {mcpFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border border-gray-200 hover:border-miami-pink/50 transition-colors">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="mt-1">{feature.icon}</div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                        <p className="text-gray-600">{feature.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="pt-4">
              <Button className="bg-miami-pink hover:bg-miami-pink/90 text-white">
                Learn About MCP
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 