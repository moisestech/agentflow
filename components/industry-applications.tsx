"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Building2, Phone, Lightbulb, Heart, DollarSign, ShieldCheck } from "lucide-react"

const industries = [
  {
    icon: <Building2 className="h-10 w-10 text-miami-pink" />,
    title: "Enterprise",
    description:
      "AI Agents automate complex business processes, enhance customer service with intelligent assistants, and optimize operations through data-driven decision making.",
    examples: "Document processing, knowledge management, and intelligent workflow automation.",
  },
  {
    icon: <DollarSign className="h-10 w-10 text-miami-pink" />,
    title: "Finance",
    description:
      "AI Agents analyze market trends, detect fraud patterns, automate trading strategies, and provide personalized financial advice to clients.",
    examples: "Risk assessment, portfolio management, and regulatory compliance monitoring.",
  },
  {
    icon: <Heart className="h-10 w-10 text-miami-pink" />,
    title: "Healthcare",
    description:
      "AI Agents assist in medical research, patient care coordination, clinical documentation, and personalized treatment recommendations.",
    examples: "Medical literature analysis, patient triage, and treatment planning assistance.",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-miami-pink" />,
    title: "Cybersecurity",
    description:
      "AI Agents monitor network traffic, detect anomalies, respond to threats, and continuously adapt security protocols to emerging risks.",
    examples: "Threat detection, incident response, and vulnerability assessment.",
  },
  {
    icon: <Phone className="h-10 w-10 text-miami-pink" />,
    title: "Telecommunications",
    description:
      "AI Agents optimize network performance, predict maintenance needs, enhance customer support, and automate service provisioning.",
    examples: "Network optimization, predictive maintenance, and customer service automation.",
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-miami-pink" />,
    title: "Energy",
    description:
      "AI Agents forecast energy demand, optimize grid operations, monitor equipment health, and support renewable energy integration.",
    examples: "Demand forecasting, grid management, and sustainable energy optimization.",
  },
]

export function IndustryApplications() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="AI Agents Across Industries"
          subtitle="How autonomous AI agents are transforming business operations"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 card-hover"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-miami-pink/10 rounded-full mb-4">{industry.icon}</div>

                <h3 className="text-xl font-bold mb-3">{industry.title}</h3>
                <p className="text-muted-foreground mb-4">{industry.description}</p>

                <div className="mt-auto pt-4 border-t border-gray-100 w-full">
                  <p className="text-sm font-medium text-miami-pink">Applications:</p>
                  <p className="text-sm">{industry.examples}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

