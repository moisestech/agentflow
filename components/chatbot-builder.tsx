"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageSquare, Bot, Zap } from "lucide-react"

export function ChatbotBuilder() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 text-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Build Powerful Chatbots</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Create intelligent conversational agents that understand context and provide accurate responses
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-miami-pink/10 flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-miami-pink" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Natural Conversations</h3>
                <p className="text-gray-600">Build chatbots that understand context and maintain coherent conversations</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-miami-pink/10 flex items-center justify-center">
                <Bot className="h-6 w-6 text-miami-pink" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Custom Knowledge Base</h3>
                <p className="text-gray-600">Connect your agents to your own data sources for accurate, domain-specific responses</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-miami-pink/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-miami-pink" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Multi-Tool Integration</h3>
                <p className="text-gray-600">Equip your agents with tools to perform actions beyond just conversation</p>
              </div>
            </div>
            
            <div className="mt-8">
              <Button className="bg-miami-pink hover:bg-miami-pink/90 text-white">
                Learn Chatbot Development
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-xl">
              <Image 
                src={IMAGES.buildChatbots1} 
                alt="Building Chatbots" 
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 h-48 w-48 rounded-xl overflow-hidden shadow-lg border-4 border-white">
              <Image 
                src={IMAGES.messageInputs} 
                alt="Message Inputs" 
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 