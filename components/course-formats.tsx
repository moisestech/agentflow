"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Calendar, Users, ArrowRight, Zap } from "lucide-react"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const courseFormats = [
  {
    title: "Quick Workshops",
    description: "Focused, hands-on sessions to learn specific AI agent skills in just a few hours.",
    icon: <Clock className="h-8 w-8 text-miami-pink" />,
    duration: "2-3 hours",
    commitment: "Low",
    popular: false,
    image: IMAGES.buildChatbots1,
    courses: [
      {
        title: "Building Your First RAG Agent",
        date: "June 10, 2025",
        price: "$49",
        level: "Beginner",
      },
      {
        title: "LangSmith Debugging Masterclass",
        date: "June 17, 2025",
        price: "$59",
        level: "Intermediate",
      },
      {
        title: "Multi-Agent Communication Patterns",
        date: "June 24, 2025",
        price: "$69",
        level: "Advanced",
      },
    ],
  },
  {
    title: "Intensive Bootcamps",
    description: "Deep-dive, full-day immersive experiences to master complex AI agent concepts.",
    icon: <Calendar className="h-8 w-8 text-miami-pink" />,
    duration: "1 day (6-8 hours)",
    commitment: "Medium",
    popular: true,
    image: IMAGES.agentActions1,
    courses: [
      {
        title: "LangChain Fundamentals Bootcamp",
        date: "July 5, 2025",
        price: "$199",
        level: "Beginner-Intermediate",
      },
      {
        title: "LangGraph Advanced Workflows",
        date: "July 12, 2025",
        price: "$249",
        level: "Intermediate-Advanced",
      },
      {
        title: "Enterprise Agent Architecture",
        date: "July 19, 2025",
        price: "$299",
        level: "Advanced",
      },
    ],
  },
  {
    title: "Comprehensive Programs",
    description: "Complete learning journeys with mentorship, projects, and certification.",
    icon: <Users className="h-8 w-8 text-miami-pink" />,
    duration: "4-10 weeks",
    commitment: "High",
    popular: false,
    image: IMAGES.learningProcess,
    courses: [
      {
        title: "AI Agent Engineer Certification",
        date: "Starts Monthly",
        price: "$1,499",
        level: "All Levels",
      },
      {
        title: "Enterprise AI Transformation",
        date: "Custom Schedule",
        price: "$2,999",
        level: "Team Training",
      },
      {
        title: "AI Agent Architect Masterclass",
        date: "Quarterly Cohorts",
        price: "$3,499",
        level: "Advanced",
      },
    ],
  },
]

export function CourseFormats() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Learning Formats for Every Schedule"
          subtitle="Choose the format that fits your learning style and availability"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {courseFormats.map((format, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`h-full card-hover ${format.popular ? "border-miami-pink shadow-md" : ""}`}>
                <div className="relative h-48 w-full">
                  <Image 
                    src={format.image} 
                    alt={format.title} 
                    fill
                    className="object-cover rounded-t-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">{format.title}</h3>
                    <div className="flex items-center text-sm text-white/80">
                      <span className="mr-3">{format.duration}</span>
                      <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                        {format.commitment} Commitment
                      </Badge>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  {format.popular && (
                    <div className="absolute -top-3 right-4">
                      <Badge className="bg-miami-pink hover:bg-miami-pink">
                        <Zap className="mr-1 h-3 w-3" /> Most Popular
                      </Badge>
                    </div>
                  )}

                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-miami-pink/10 rounded-lg mr-4">{format.icon}</div>
                    <div>
                      <p className="text-muted-foreground">{format.description}</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    {format.courses.map((course, i) => (
                      <div key={i} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-sm">{course.title}</h4>
                            <p className="text-xs text-muted-foreground">{course.date}</p>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {course.level}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-bold text-miami-pink">{course.price}</span>
                          <Button variant="link" size="sm" className="h-auto p-0 text-xs">
                            Learn More
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full group">
                    <span>View All {format.title}</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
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

