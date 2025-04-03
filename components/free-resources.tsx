"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, BookOpen, ArrowRight, Download, Video, FileText } from "lucide-react"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const resources = [
  {
    title: "Introduction to AI Agents",
    duration: "2 weeks",
    level: "Beginner",
    description:
      "Learn the fundamentals of AI agents, their capabilities, and how they differ from traditional AI applications.",
    image: IMAGES.aiIcon,
    type: "Course",
    icon: <BookOpen className="h-5 w-5 text-miami-pink" />,
  },
  {
    title: "LangChain Quickstart",
    duration: "3 weeks",
    level: "Beginner",
    description: "Get started with LangChain and build your first AI agent with this hands-on introduction.",
    image: IMAGES.langGraph2,
    type: "Tutorial",
    icon: <FileText className="h-5 w-5 text-miami-pink" />,
  },
  {
    title: "Building a Simple RAG System",
    duration: "45 minutes",
    level: "Intermediate",
    description: "Learn how to implement Retrieval-Augmented Generation to ground your AI agents in factual data.",
    image: IMAGES.buildingBlocks,
    type: "Video",
    icon: <Video className="h-5 w-5 text-miami-pink" />,
  },
  {
    title: "Multi-Agent Communication Patterns",
    duration: "1 month",
    level: "Advanced",
    description: "Explore patterns for creating systems of agents that can communicate and collaborate effectively.",
    image: IMAGES.lightbulb,
    type: "Guide",
    icon: <FileText className="h-5 w-5 text-miami-pink" />,
  },
  {
    title: "LangGraph Workflow Templates",
    duration: "1 week",
    level: "Intermediate",
    description: "Ready-to-use templates for common LangGraph workflows to accelerate your development.",
    image: IMAGES.langGraph1,
    type: "Templates",
    icon: <Download className="h-5 w-5 text-miami-pink" />,
  },
  {
    title: "Agent Evaluation Framework",
    duration: "2 weeks",
    level: "Advanced",
    description: "A comprehensive framework for evaluating the performance and reliability of your AI agents.",
    image: IMAGES.agentActions2,
    type: "Framework",
    icon: <FileText className="h-5 w-5 text-miami-pink" />,
  },
]

export function FreeResources() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Free AI Agent Resources"
          subtitle="Start learning with these free resources from AgentFlow Academy"
        />

        <div className="mt-12 relative">
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-miami-pink/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-miami-teal/10 rounded-full blur-3xl -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden border border-gray-200 hover:border-miami-pink/50 transition-colors">
                  <div className="relative h-40 w-full">
                    <Image 
                      src={resource.image} 
                      alt={resource.title} 
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-medium text-miami-pink flex items-center">
                      {resource.icon}
                      <span className="ml-1">{resource.type}</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4 text-miami-pink" />
                      <span className="text-sm text-gray-500">{resource.duration}</span>
                      <span className="mx-2 text-gray-300">•</span>
                      <BookOpen className="h-4 w-4 text-miami-pink" />
                      <span className="text-sm text-gray-500">{resource.level}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{resource.title}</h3>
                    <p className="text-gray-600 mb-4">{resource.description}</p>
                    <Button variant="outline" className="w-full border-miami-pink text-miami-pink hover:bg-miami-pink hover:text-white">
                      Access Resource
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 bg-white rounded-xl p-8 shadow-lg border border-gray-100"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/3">
              <div className="relative h-64 w-full rounded-lg overflow-hidden">
                <Image 
                  src={IMAGES.learningProcess} 
                  alt="Resource library" 
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold">Resource Library</h3>
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-2xl font-bold mb-4">Access Our Complete Resource Library</h3>
              <p className="text-muted-foreground mb-6">
                Get access to our complete library of resources, including code samples, templates, guides, and more.
                All resources are free and regularly updated to reflect the latest developments in AI agent technology.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center">
                  <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                    <Download className="h-5 w-5 text-miami-pink" />
                  </div>
                  <span>100+ Code Samples</span>
                </div>
                <div className="flex items-center">
                  <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                    <FileText className="h-5 w-5 text-miami-pink" />
                  </div>
                  <span>50+ Technical Guides</span>
                </div>
                <div className="flex items-center">
                  <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                    <Video className="h-5 w-5 text-miami-pink" />
                  </div>
                  <span>30+ Video Tutorials</span>
                </div>
                <div className="flex items-center">
                  <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                    <BookOpen className="h-5 w-5 text-miami-pink" />
                  </div>
                  <span>20+ Project Templates</span>
                </div>
              </div>
              <Button className="mt-6 group">
                <span>Browse All Resources</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

