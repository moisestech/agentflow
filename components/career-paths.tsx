"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Code, Database, LineChart, Cpu, Briefcase, GraduationCap } from "lucide-react"

const careerPaths = [
  {
    title: "AI Agent Engineer",
    description:
      "Build autonomous AI systems that can reason, plan, and execute tasks with minimal human intervention.",
    icon: <Cpu className="h-6 w-6 text-miami-pink" />,
    salary: "$150k-220k",
    skills: ["LangChain", "LangGraph", "OpenAI SDK", "Python", "Vector Databases"],
    growth: "High demand (+135% YoY)",
  },
  {
    title: "LLM Operations Specialist",
    description: "Monitor, debug, and optimize large language model applications in production environments.",
    icon: <LineChart className="h-6 w-6 text-miami-pink" />,
    salary: "$130k-190k",
    skills: ["LangSmith", "Prompt Engineering", "Observability", "Performance Tuning"],
    growth: "Emerging role (+85% YoY)",
  },
  {
    title: "Autonomous Systems Architect",
    description: "Design complex multi-agent systems that can collaborate to solve sophisticated problems.",
    icon: <Code className="h-6 w-6 text-miami-pink" />,
    salary: "$160k-240k",
    skills: ["LangGraph", "Multi-agent Design", "System Architecture", "Tool Integration"],
    growth: "High growth (+110% YoY)",
  },
  {
    title: "AI Infrastructure Engineer",
    description: "Build and maintain the infrastructure needed to deploy and scale AI agent applications.",
    icon: <Database className="h-6 w-6 text-miami-pink" />,
    salary: "$140k-210k",
    skills: ["Vector Databases", "API Design", "Cloud Infrastructure", "Performance Optimization"],
    growth: "Steady demand (+65% YoY)",
  },
]

export function CareerPaths() {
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
          title="Your Path to an AI Agent Career"
          subtitle="Chart your path to a $200k+ career in the fastest-growing AI specialization"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {careerPaths.map((path, index) => (
            <motion.div key={index} variants={itemVariants} className="flex">
              <Card className="w-full card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-miami-pink/10 rounded-lg mr-4">{path.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold">{path.title}</h3>
                      <p className="text-miami-pink font-medium">{path.salary}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{path.description}</p>

                  <div className="mb-4">
                    <div className="flex items-center mb-2">
                      <Briefcase className="h-4 w-4 text-miami-pink mr-2" />
                      <span className="text-sm font-medium">Key Skills</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {path.skills.map((skill, i) => (
                        <Badge key={i} variant="outline" className="bg-miami-pink/5">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <GraduationCap className="h-4 w-4 mr-1" />
                      <span>{path.growth}</span>
                    </div>
                    <Button size="sm">Explore Path</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

