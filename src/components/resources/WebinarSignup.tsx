"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface WebinarSignupProps {
  title: string
  date: string
  time: string
  duration: string
  speaker: string
  level: string
  description: string
  buttonText?: string
}

export function WebinarSignup({
  title,
  date,
  time,
  duration,
  speaker,
  level,
  description,
  buttonText = "Reserve Your Spot",
}: WebinarSignupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden border-none shadow-lg">
        <CardContent className="p-0">
          <div className="bg-miami-teal/10 p-6">
            <Badge className="mb-3 bg-miami-teal text-white hover:bg-miami-teal/90">Upcoming Webinar</Badge>
            <h2 className="text-2xl font-bold mb-2">{title}</h2>

            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-miami-teal mr-2" />
                <span className="text-sm">{date}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-miami-teal mr-2" />
                <span className="text-sm">
                  {time} ({duration})
                </span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 text-miami-teal mr-2" />
                <span className="text-sm">With {speaker}</span>
              </div>
            </div>

            <Badge variant="outline" className="mb-4">
              {level} Level
            </Badge>

            <p className="mb-6">{description}</p>

            <Button className="w-full bg-miami-teal hover:bg-miami-teal/90">{buttonText}</Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

