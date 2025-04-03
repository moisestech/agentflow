"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import BackgroundPaths from "./background-paths"

export function HeroSection() {
  return (
    <div className="relative overflow-hidden min-h-screen flex items-center">
      {/* Interactive background */}
      <BackgroundPaths />

      {/* Background elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-miami-pink/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-miami-teal/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-24 relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto"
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
            className="text-xl md:text-2xl mb-4 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            Master AI Agents with LangChain, LangSmith, LangGraph, and OpenAI Agent SDK
          </motion.p>

          <motion.p
            className="text-lg mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            Taught by Tad Duval
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <div className="inline-block group relative bg-gradient-to-r from-miami-pink to-miami-teal p-px rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Button
                size="lg"
                variant="default"
                className="relative z-10 px-8 py-6 text-lg font-semibold group-hover:-translate-y-0.5 transition-transform duration-300"
              >
                <span>Enroll Now</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

