"use client"

import { motion } from "framer-motion"
import { Link, Code, LineChart, Cpu } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const frameworks = [
  {
    title: "LangChain",
    description: "Structure multi-tool agent workflows using chains, prompts, retrievers, and memory.",
    icon: <Link className="h-8 w-8 text-miami-pink" />,
    buttonText: "Explore LangChain",
    image: IMAGES.buildAgent1,
  },
  {
    title: "LangGraph",
    description: "Create directed, multi-branching graphs of agents and tools using persistent memory flows.",
    icon: <Code className="h-8 w-8 text-miami-pink" />,
    buttonText: "Explore LangGraph",
    image: IMAGES.langGraph1,
  },
  {
    title: "LangSmith",
    description: "Debug and track agent executions with traces, steps, and observability pipelines.",
    icon: <LineChart className="h-8 w-8 text-miami-pink" />,
    buttonText: "Explore LangSmith",
    image: IMAGES.agentActions1,
  },
  {
    title: "OpenAI Agent SDK",
    description: "Deploy serverless API agents with secure tooling, vector search, and fine-tuned execution plans.",
    icon: <Cpu className="h-8 w-8 text-miami-pink" />,
    buttonText: "Explore SDK",
    image: IMAGES.agentActions2,
  },
]

export function FrameworkCards() {
  return (
    <section className="py-20 bg-white text-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Powerful Frameworks</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Master the tools that power the future of AI development
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {frameworks.map((framework, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white border border-gray-200 hover:border-miami-pink/50 transition-colors overflow-hidden">
                <div className="relative h-40 w-full">
                  <Image 
                    src={framework.image} 
                    alt={framework.title} 
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="mb-4">{framework.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{framework.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{framework.description}</p>
                  <Button variant="outline" className="w-full border-miami-pink text-miami-pink hover:bg-miami-pink hover:text-white">
                    {framework.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

