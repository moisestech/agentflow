"use client"

import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ArrowRight } from "lucide-react"

export function PathForm() {
  return (
    <section className="py-20 bg-miami-pink/5 border-y border-miami-pink/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-8 border border-miami-pink/10"
          >
            <h2 className="text-3xl font-bold mb-2 text-center">Your Path to AI Agent Mastery</h2>
            <p className="text-center text-muted-foreground mb-8">
              Get a personalized learning path based on your goals and experience
            </p>

            <form className="space-y-6">
              <div>
                <Label htmlFor="path">Select your career goal:</Label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Choose a career path" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ai-engineer">AI Agent Engineer</SelectItem>
                    <SelectItem value="llm-ops">LLM Operations Specialist</SelectItem>
                    <SelectItem value="architect">Autonomous Systems Architect</SelectItem>
                    <SelectItem value="infrastructure">AI Infrastructure Engineer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="experience">Your experience level:</Label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select your experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner (New to AI)</SelectItem>
                    <SelectItem value="intermediate">Intermediate (Some AI experience)</SelectItem>
                    <SelectItem value="advanced">Advanced (Worked with LLMs before)</SelectItem>
                    <SelectItem value="expert">Expert (Looking to specialize in agents)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email me at:</Label>
                  <Input id="email" type="email" placeholder="you@example.com" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="phone">Text me at: (optional)</Label>
                  <Input id="phone" type="tel" placeholder="(123) 456-7890" className="mt-1" />
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className="text-sm leading-tight">
                  By clicking "Get Your Path," I consent to receive communications from AgentFlow Academy. I acknowledge
                  that my data will be used in accordance with the Privacy Policy.
                </Label>
              </div>

              <Button type="submit" className="w-full group">
                <span>Get Your Path</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

