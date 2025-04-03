"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

interface TestimonialProps {
  name: string
  role: string
  image: string
  course: string
  quote: string
  rating: number
}

export function Testimonial({ name, role, image, course, quote, rating }: TestimonialProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="h-full card-hover">
        <CardContent className="p-6">
          <div className="flex items-start mb-4">
            <Avatar className="h-12 w-12 mr-4">
              <AvatarImage src={image} alt={name} />
              <AvatarFallback>{name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold">{name}</h3>
              <p className="text-sm text-muted-foreground">{role}</p>
              <div className="flex items-center mt-1">
                {[...Array(rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
            <Badge className="ml-auto bg-miami-pink/10 text-miami-pink hover:bg-miami-pink/20">{course}</Badge>
          </div>

          <blockquote className="italic text-muted-foreground">"{quote}"</blockquote>
        </CardContent>
      </Card>
    </motion.div>
  )
}

