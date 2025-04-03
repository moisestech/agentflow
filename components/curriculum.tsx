"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { BookOpen, Link2, GitBranch, Database, Upload, FileCheck } from "lucide-react"

const weeks = [
  {
    week: 1,
    title: "Foundations of Agent Design",
    description: "Agents vs Chatbots, Tool Use, LangChain basics",
    icon: <BookOpen className="h-5 w-5 text-miami-pink" />,
  },
  {
    week: 2,
    title: "Chains, Tools, and Callbacks",
    description: "Orchestrating logic flow",
    icon: <Link2 className="h-5 w-5 text-miami-pink" />,
  },
  {
    week: 3,
    title: "LangGraph Patterns",
    description: "Persistent agents and decision workflows",
    icon: <GitBranch className="h-5 w-5 text-miami-pink" />,
  },
  {
    week: 4,
    title: "Memory, Tracing, and Debugging with LangSmith",
    description: "Observability and performance optimization",
    icon: <Database className="h-5 w-5 text-miami-pink" />,
  },
  {
    week: 5,
    title: "Deploying Agents via OpenAI Agent SDK",
    description: "Auth, endpoints, cost optimization",
    icon: <Upload className="h-5 w-5 text-miami-pink" />,
  },
  {
    week: 6,
    title: "Final Project",
    description: "Build, test, and deploy your own production-ready agent",
    icon: <FileCheck className="h-5 w-5 text-miami-pink" />,
  },
]

export function Curriculum() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Program Curriculum Overview"
          subtitle="A comprehensive journey from fundamentals to production-ready AI agents"
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-miami-pink to-miami-teal" />

            {/* Timeline items */}
            <div className="space-y-8">
              {weeks.map((week, index) => (
                <motion.div
                  key={index}
                  className="relative pl-20"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[29px] top-1 w-5 h-5 rounded-full bg-white border-2 border-miami-pink transform -translate-x-1/2" />

                  {/* Icon circle */}
                  <div className="absolute left-0 top-0 flex items-center justify-center w-10 h-10 rounded-full bg-miami-pink/10">
                    {week.icon}
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 card-hover">
                    <div className="flex items-center mb-2">
                      <span className="text-sm font-medium px-2 py-1 rounded-full bg-miami-pink/10 text-miami-pink">
                        Week {week.week}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{week.title}</h3>
                    <p className="text-muted-foreground">{week.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

