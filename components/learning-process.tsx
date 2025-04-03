"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function LearningProcess() {
  return (
    <section className="py-20 bg-white text-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Your Learning Journey</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A structured approach to mastering AI agent development
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[500px] rounded-xl overflow-hidden shadow-xl">
            <Image 
              src={IMAGES.learningProcess} 
              alt="Learning Process" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Hands-on Projects</h3>
              <p>Build real-world AI agents from day one</p>
            </div>
          </div>
          
          <div>
            <div className="relative h-[300px] rounded-xl overflow-hidden shadow-xl mb-6">
              <Image 
                src={IMAGES.learningSteps} 
                alt="Learning Steps" 
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Structured Curriculum</h3>
                <p>Progressive learning path from basics to advanced concepts</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                  <span className="text-miami-pink font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">Foundation</h3>
                  <p className="text-gray-600">Master the core concepts of AI agents and LLMs</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                  <span className="text-miami-pink font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">Development</h3>
                  <p className="text-gray-600">Build your first agents with hands-on projects</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                  <span className="text-miami-pink font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">Advanced</h3>
                  <p className="text-gray-600">Create complex multi-agent systems and workflows</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                  <span className="text-miami-pink font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">Production</h3>
                  <p className="text-gray-600">Deploy and scale your agents in real-world applications</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <Button className="bg-miami-pink hover:bg-miami-pink/90 text-white">
                Explore Curriculum
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 