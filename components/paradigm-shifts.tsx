"use client"

import { motion } from "framer-motion"
import { Brain, Lightbulb, Workflow, Rocket } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"

const features = [
  {
    icon: <Brain className="h-6 w-6 text-miami-pink" />,
    title: "Autonomous Decision-Making",
    description: "Learn how AI agents use reasoning, planning, and tool integration to act independently.",
  },
  {
    icon: <Lightbulb className="h-6 w-6 text-miami-pink" />,
    title: "Memory & Context Awareness",
    description: "Build agents that remember past interactions and adapt dynamically using LangSmith.",
  },
  {
    icon: <Workflow className="h-6 w-6 text-miami-pink" />,
    title: "Multi-Step Reasoning & Tool Use",
    description:
      "Structure workflows that allow agents to break down complex tasks into actionable steps with LangChain and LangGraph.",
  },
  {
    icon: <Rocket className="h-6 w-6 text-miami-pink" />,
    title: "Deployment & Scaling",
    description: "Deploy high-performance AI agents using OpenAI Agent SDK and ensure they operate at scale.",
  },
]

export function ParadigmShifts() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Three Paradigm Shifts That Will Transform How You Build AI Agents"
          subtitle="AI Agents aren't just chatbots—they are autonomous problem solvers. Mastering these shifts will change how you develop intelligent systems forever:"
        />

        <motion.ul
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.li
              key={index}
              variants={itemVariants}
              className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-sm border border-gray-100 card-hover"
            >
              <div className="flex-shrink-0 p-2 bg-miami-pink/10 rounded-lg">{feature.icon}</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

