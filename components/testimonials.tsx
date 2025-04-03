"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager at TechCorp",
    image: "/placeholder.svg?height=80&width=80",
    course: "No-Code AI Agents",
    quote:
      "As a non-technical PM, I was skeptical about building AI agents. AgentFlow Academy's no-code track changed everything. I've now deployed three agents that have transformed our customer support workflow.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Software Engineer",
    image: "/placeholder.svg?height=80&width=80",
    course: "LangChain Fundamentals",
    quote:
      "The hands-on projects and expert guidance helped me go from zero to building production-ready agents in weeks. The community support is incredible, and the instructors really know their stuff.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "AI Researcher",
    image: "/placeholder.svg?height=80&width=80",
    course: "Advanced Agent Architecture",
    quote:
      "Even as someone with ML experience, I learned so much about agent design patterns and optimization techniques. The advanced course pushed me to think differently about multi-agent systems.",
    rating: 5,
  },
  {
    name: "David Wilson",
    role: "CTO at FinTech Startup",
    image: "/placeholder.svg?height=80&width=80",
    course: "Enterprise AI Transformation",
    quote:
      "We enrolled our entire engineering team in AgentFlow Academy. The ROI has been incredible - we've automated complex workflows and built custom agents that have reduced operational costs by 35%.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="What Our Students Say"
          subtitle="Join thousands of professionals who have transformed their careers with AgentFlow Academy"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start mb-4">
                    <Avatar className="h-12 w-12 mr-4">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bold">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <div className="flex items-center mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <Badge className="ml-auto bg-miami-pink/10 text-miami-pink hover:bg-miami-pink/20">
                      {testimonial.course}
                    </Badge>
                  </div>

                  <blockquote className="italic text-muted-foreground">"{testimonial.quote}"</blockquote>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

