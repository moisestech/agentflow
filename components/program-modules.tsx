"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle2, BookOpen } from "lucide-react"

const modules = [
  {
    title: "LangChain Fundamentals",
    duration: "4 weeks",
    level: "Beginner",
    description:
      "Master the core components of LangChain to build flexible, powerful AI applications with chains, agents, and memory systems.",
    skills: [
      "Prompt Templates",
      "Chains & Sequences",
      "Memory Systems",
      "Tool Integration",
      "Retrieval-Augmented Generation",
      "Agent Frameworks",
    ],
  },
  {
    title: "LangGraph for Complex Workflows",
    duration: "3 weeks",
    level: "Intermediate",
    description:
      "Design stateful, controllable agent workflows using LangGraph's graph-based orchestration capabilities.",
    skills: [
      "Graph Nodes & Edges",
      "Control Flow",
      "Stateful Memory",
      "Multi-Actor Systems",
      "Human-in-the-Loop Design",
      "Reliability Patterns",
    ],
  },
  {
    title: "LangSmith for Debugging & Monitoring",
    duration: "2 weeks",
    level: "Intermediate",
    description: "Implement professional debugging, testing, and monitoring for your AI applications using LangSmith.",
    skills: [
      "Trace Logging",
      "Prompt & Model Repository",
      "Evaluation & Feedback",
      "Metrics & Monitoring",
      "Dataset Testing",
      "Performance Optimization",
    ],
  },
  {
    title: "OpenAI Agent SDK Deployment",
    duration: "3 weeks",
    level: "Advanced",
    description:
      "Deploy production-ready AI agents using OpenAI's Agent SDK with secure tooling and optimized execution.",
    skills: [
      "Agent Configuration",
      "Tool Development",
      "Handoffs & Delegation",
      "Guardrails Implementation",
      "Tracing & Observability",
      "Production Deployment",
    ],
  },
  {
    title: "Capstone Project: Multi-Agent System",
    duration: "4 weeks",
    level: "Advanced",
    description:
      "Build a complete multi-agent system that solves a real-world problem, integrating all frameworks learned throughout the program.",
    skills: [
      "System Architecture",
      "Agent Collaboration",
      "Tool Integration",
      "Performance Tuning",
      "Error Handling",
      "Production Deployment",
    ],
  },
]

export function ProgramModules() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="Program Modules" subtitle="A comprehensive curriculum to master AI agent development" />

        <div className="mt-12 space-y-8">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden card-hover">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-4">
                    <div className="bg-miami-pink/10 p-6 flex flex-col justify-center">
                      <h3 className="text-xl font-bold mb-2">{module.title}</h3>
                      <div className="flex items-center text-sm mb-2">
                        <Clock className="h-4 w-4 text-miami-pink mr-2" />
                        <span>{module.duration}</span>
                      </div>
                      <Badge className="w-fit bg-miami-pink text-white hover:bg-miami-pink">{module.level}</Badge>
                    </div>

                    <div className="p-6 md:col-span-3">
                      <p className="text-muted-foreground mb-4">{module.description}</p>

                      <div>
                        <div className="flex items-center mb-3">
                          <BookOpen className="h-4 w-4 text-miami-pink mr-2" />
                          <span className="font-medium">Skills Covered</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                          {module.skills.map((skill, i) => (
                            <div key={i} className="flex items-start">
                              <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{skill}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

