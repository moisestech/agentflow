"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Code, BookOpen, Rocket, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import BackgroundPaths from "./background-paths"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const audienceSegments = [
  {
    id: "no-code",
    label: "No-Code",
    icon: <Users className="h-4 w-4" />,
    title: "AI Agents for Everyone",
    description:
      "Learn to build and deploy AI agents without writing a single line of code. Perfect for business professionals, product managers, and entrepreneurs.",
    benefits: [
      "Build agents using visual interfaces",
      "Automate workflows and processes",
      "No programming experience required",
      "Deploy in hours, not weeks",
    ],
    cta: "Start No-Code Journey",
    duration: "4-week program",
    format: "Weekly live sessions + on-demand",
  },
  {
    id: "beginner",
    label: "Beginner",
    icon: <BookOpen className="h-4 w-4" />,
    title: "AI Agent Foundations",
    description:
      "Master the basics of AI agent development with guided, hands-on projects. Ideal for developers new to AI or LLMs.",
    benefits: [
      "Learn Python fundamentals for AI",
      "Build your first LangChain agent",
      "Understand prompt engineering",
      "Deploy simple but powerful agents",
    ],
    cta: "Begin Your Journey",
    duration: "6-week program",
    format: "Structured curriculum + projects",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    icon: <Code className="h-4 w-4" />,
    title: "Advanced Agent Development",
    description:
      "Take your skills to the next level with complex workflows, multi-agent systems, and production deployment strategies.",
    benefits: [
      "Master LangGraph for complex workflows",
      "Implement advanced memory systems",
      "Debug and monitor with LangSmith",
      "Build multi-agent collaborative systems",
    ],
    cta: "Level Up Your Skills",
    duration: "8-week program",
    format: "Deep dives + hands-on projects",
  },
  {
    id: "advanced",
    label: "Advanced",
    icon: <Rocket className="h-4 w-4" />,
    title: "AI Agent Architecture",
    description:
      "Design and deploy sophisticated agent systems at scale. For experienced developers ready to push the boundaries.",
    benefits: [
      "Architect enterprise-grade agent systems",
      "Optimize for performance and cost",
      "Implement advanced security measures",
      "Deploy with OpenAI Agent SDK at scale",
    ],
    cta: "Master Agent Architecture",
    duration: "10-week program",
    format: "Expert mentorship + capstone project",
  },
]

export function SegmentedHero() {
  return (
    <div className="relative overflow-hidden bg-white text-gray-900">
      <div className="absolute inset-0">
        <BackgroundPaths />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Master AI Agents with
              <span className="block text-miami-pink">AgentFlow Academy</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Learn to build, deploy, and scale AI agents using LangChain, LangSmith, LangGraph, and OpenAI Agent SDK
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-miami-pink hover:bg-miami-pink/90 text-white">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-miami-pink text-miami-pink hover:bg-miami-pink/10">
                View Courses
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative h-[400px] w-full rounded-xl overflow-hidden shadow-2xl">
              <Image 
                src={IMAGES.intelligenceBrain} 
                alt="AI Intelligence Brain" 
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <Image 
                src={IMAGES.mascot} 
                alt="AgentFlow Mascot" 
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
        
        <motion.div
          className="text-center max-w-4xl mx-auto mb-12 mt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-block mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-miami-pink/10 text-miami-pink">
              <Sparkles className="mr-1 h-4 w-4" />
              The Future of AI Development
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {["AgentFlow", "Academy"].map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.4 + wordIndex * 0.1 + letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block gradient-text"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl mb-8 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            Master AI Agents with LangChain, LangSmith, LangGraph, and OpenAI Agent SDK
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <Tabs defaultValue="no-code" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
              {audienceSegments.map((segment) => (
                <TabsTrigger key={segment.id} value={segment.id} className="flex items-center gap-2">
                  {segment.icon}
                  <span>{segment.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {audienceSegments.map((segment) => (
              <TabsContent key={segment.id} value={segment.id} className="mt-0">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 border border-gray-100 shadow-lg">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-2/3">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className="bg-miami-pink text-white">{segment.duration}</Badge>
                        <Badge variant="outline">{segment.format}</Badge>
                      </div>

                      <h2 className="text-3xl font-bold mb-4">{segment.title}</h2>
                      <p className="text-lg text-muted-foreground mb-6">{segment.description}</p>

                      <ul className="space-y-2 mb-6">
                        {segment.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <div className="mr-2 mt-1 h-5 w-5 flex-shrink-0 rounded-full bg-miami-pink/10 flex items-center justify-center">
                              <ArrowRight className="h-3 w-3 text-miami-pink" />
                            </div>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="inline-block group relative bg-gradient-to-r from-miami-pink to-miami-teal p-px rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                          <Button
                            size="lg"
                            variant="default"
                            className="relative z-10 px-8 py-6 text-lg font-semibold group-hover:-translate-y-0.5 transition-transform duration-300"
                          >
                            <span>{segment.cta}</span>
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Button>
                        </div>
                        <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                          Learn More
                        </Button>
                      </div>
                    </div>

                    <div className="md:w-1/3 flex flex-col gap-4">
                      <div className="bg-miami-pink/5 rounded-lg p-4 border border-miami-pink/10">
                        <h3 className="font-medium mb-2">Free Resources</h3>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center">
                            <ArrowRight className="h-3 w-3 text-miami-pink mr-2" />
                            <span>Quickstart Guide (PDF)</span>
                          </li>
                          <li className="flex items-center">
                            <ArrowRight className="h-3 w-3 text-miami-pink mr-2" />
                            <span>Intro Webinar (45 min)</span>
                          </li>
                          <li className="flex items-center">
                            <ArrowRight className="h-3 w-3 text-miami-pink mr-2" />
                            <span>Sample Project (GitHub)</span>
                          </li>
                        </ul>
                        <Button variant="link" className="text-miami-pink p-0 h-auto mt-2">
                          Access Free Resources
                        </Button>
                      </div>

                      <div className="bg-miami-teal/5 rounded-lg p-4 border border-miami-teal/10">
                        <h3 className="font-medium mb-2">Next Webinar</h3>
                        <p className="text-sm mb-2">
                          "Building Your First AI Agent"
                          <br />
                          June 15, 2025 • 1:00 PM EST
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Reserve Your Spot
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}

