"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

interface SyllabusModule {
  title: string
  description: string
  duration: string
  level: string
  topics: string[]
}

interface SyllabusOverviewProps {
  modules: SyllabusModule[]
}

export function SyllabusOverview({ modules }: SyllabusOverviewProps) {
  return (
    <div className="space-y-6">
      {modules.map((module, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value={`module-${index}`} className="border rounded-lg overflow-hidden">
              <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full text-left">
                  <div>
                    <h3 className="font-bold text-lg">{module.title}</h3>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                  </div>
                  <div className="flex gap-2 mt-2 sm:mt-0">
                    <Badge variant="outline">{module.duration}</Badge>
                    <Badge className="bg-miami-pink text-white">{module.level}</Badge>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3">Topics Covered:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {module.topics.map((topic, i) => (
                      <div key={i} className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      ))}
    </div>
  )
}

