"use client"

import { motion } from "framer-motion"
import { Check, Zap } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    title: "Free",
    description: "Get access to core course content and community",
    price: "$0",
    features: ["Intro Modules", "Newsletter", "Community Chat"],
    buttonText: "Get Started",
    popular: false,
  },
  {
    title: "Pro",
    description: "Full course, code access, examples, and updates",
    price: "$199",
    features: [
      "All Modules",
      "Project Templates",
      "Downloadable PDFs",
      "Priority Support",
      "Certificate of Completion",
    ],
    buttonText: "Buy Now",
    popular: true,
  },
  {
    title: "Team",
    description: "Team access with dashboard and certificate tracking",
    price: "Contact Us",
    features: ["5+ Seats", "Progress Reports", "Custom Invoices", "Dedicated Support", "Private Workshops"],
    buttonText: "Contact Sales",
    popular: false,
  },
]

export function Pricing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="Pricing Plans" subtitle="Choose the plan that's right for you" />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan, index) => (
            <motion.div key={index} variants={itemVariants} className="flex">
              <Card className={`w-full card-hover ${plan.popular ? "border-miami-pink shadow-md relative" : ""}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-0 right-0 flex justify-center">
                    <Badge className="bg-miami-pink hover:bg-miami-pink">
                      <Zap className="mr-1 h-3 w-3" /> Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className={`p-6 ${plan.popular ? "pt-8" : ""}`}>
                  <h3 className="text-2xl font-bold">{plan.title}</h3>
                  <p className="mt-2 text-muted-foreground">{plan.description}</p>

                  <div className="mt-4 mb-6">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    {plan.price !== "Contact Us" && <span className="text-muted-foreground">/lifetime</span>}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <Check className="h-5 w-5 text-miami-pink mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full mt-8 ${plan.popular ? "" : "bg-white text-miami-pink border-miami-pink hover:bg-miami-pink/10"}`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

