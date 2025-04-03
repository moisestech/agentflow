"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Clock, Users, Zap, CheckCircle, Award, Briefcase, GraduationCap } from "lucide-react"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const programs = [
  {
    title: "AI Agent Engineer Certification",
    description: "A comprehensive program covering everything from fundamentals to advanced agent development, with hands-on projects and mentorship.",
    date: "Starts Monthly",
    price: "$1,499",
    level: "All Levels",
    duration: "10 weeks",
    image: IMAGES.learningSteps,
    icon: <GraduationCap className="h-8 w-8 text-miami-pink" />,
    features: [
      "Weekly live sessions with industry experts",
      "Hands-on projects with real-world applications",
      "1-on-1 mentorship sessions",
      "Portfolio development and code reviews",
      "Industry-recognized certification",
    ],
    modules: [
      "Foundations of AI Agents",
      "LangChain and LangGraph Mastery",
      "Advanced Agent Architectures",
      "Production Deployment",
      "Capstone Project",
    ],
  },
  {
    title: "Enterprise AI Transformation",
    description: "Customized team training program to help organizations implement AI agents at scale with best practices and security considerations.",
    date: "Custom Schedule",
    price: "$2,999",
    level: "Team Training",
    duration: "4-8 weeks",
    image: IMAGES.buildAgent1,
    icon: <Briefcase className="h-8 w-8 text-miami-pink" />,
    features: [
      "Tailored curriculum for your organization",
      "On-site or virtual training options",
      "Team-based learning and collaboration",
      "Implementation roadmap and strategy",
      "Ongoing support and consultation",
    ],
    modules: [
      "Enterprise Agent Architecture",
      "Security and Compliance",
      "Scaling and Performance",
      "Integration Strategies",
      "Change Management",
    ],
  },
  {
    title: "AI Agent Architect Masterclass",
    description: "Advanced program for experienced developers to master the design and implementation of sophisticated AI agent systems.",
    date: "Quarterly Cohorts",
    price: "$3,499",
    level: "Advanced",
    duration: "8 weeks",
    image: IMAGES.agentActions1,
    icon: <Award className="h-8 w-8 text-miami-pink" />,
    features: [
      "Advanced architectural patterns",
      "Performance optimization techniques",
      "Security and ethical considerations",
      "Industry case studies and analysis",
      "Architect-level certification",
    ],
    modules: [
      "Advanced Agent Architectures",
      "Multi-Agent Systems Design",
      "Performance Optimization",
      "Security and Ethics",
      "Architecture Capstone",
    ],
  },
]

export function ComprehensivePrograms() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Comprehensive Programs"
          subtitle="Complete learning journeys with mentorship, projects, and certification"
        />

        <div className="mt-12 space-y-16">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col lg:flex-row gap-8 items-start"
            >
              <div className="w-full lg:w-1/3">
                <div className="relative h-[300px] rounded-xl overflow-hidden shadow-xl">
                  <Image 
                    src={program.image} 
                    alt={program.title} 
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <Badge className="bg-miami-pink hover:bg-miami-pink mb-2">
                      <Calendar className="mr-1 h-3 w-3" /> {program.date}
                    </Badge>
                    <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center">
                        <Clock className="mr-1 h-4 w-4" /> {program.duration}
                      </span>
                      <span className="flex items-center">
                        <Users className="mr-1 h-4 w-4" /> {program.level}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-2/3 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-miami-pink/10 rounded-lg">{program.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                    <p className="text-gray-600 mb-4">{program.description}</p>
                    <div className="flex items-center gap-4 mb-6">
                      <Badge variant="outline" className="bg-miami-pink/5">
                        <Zap className="mr-1 h-3 w-3" /> Comprehensive Program
                      </Badge>
                      <span className="font-bold text-miami-pink text-xl">{program.price}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <h4 className="font-semibold">Program Features:</h4>
                    <ul className="space-y-2">
                      {program.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-miami-pink mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Program Modules:</h4>
                    <ul className="space-y-2">
                      {program.modules.map((module, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div className="h-5 w-5 rounded-full bg-miami-pink/20 flex items-center justify-center text-miami-pink text-xs font-bold mt-0.5 flex-shrink-0">
                            {i + 1}
                          </div>
                          <span>{module}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4">
                  <Button className="bg-miami-pink hover:bg-miami-pink/90 text-white">
                    Learn More About This Program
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