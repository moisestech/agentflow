"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

const faqs = [
  {
    question: "How long do I have access?",
    answer:
      "Lifetime access to your tier, including future updates. We're constantly improving our content and you'll always have access to the latest materials.",
  },
  {
    question: "Are there refunds?",
    answer:
      "Yes, we offer a 30-day money-back guarantee for all paid plans. If you're not satisfied with the course for any reason, simply contact our support team within 30 days of purchase.",
  },
  {
    question: "Do I need ML experience?",
    answer:
      "No, we teach the Agent frameworks and concepts in an accessible way. Basic Python knowledge is helpful, but we provide all the necessary background to get started with AI agents even if you're new to machine learning.",
  },
  {
    question: "Can I upgrade later?",
    answer:
      "Yes, you can upgrade at any time and retain your progress. We'll simply charge you the difference between your current plan and the new one.",
  },
  {
    question: "What makes this course different from others?",
    answer:
      "AgentFlow Academy focuses specifically on building autonomous AI agents with the latest frameworks. We provide hands-on projects, real-world examples, and a community of practitioners to help you master these cutting-edge technologies.",
  },
  {
    question: "Will I get a certificate?",
    answer:
      "Yes, Pro and Team plan members receive a certificate of completion after finishing the course. This can be added to your LinkedIn profile or resume to showcase your AI agent development skills.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about AgentFlow Academy"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-12">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
          
          <motion.div
            className="relative h-[500px] rounded-xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Image 
              src={IMAGES.learningAgents} 
              alt="Learning Agents" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Join Our Community</h3>
              <p>Connect with other AI agent developers and share your journey</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

