"use client"

import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Mail, Calendar, FileText, ArrowRight } from "lucide-react"

export function LeadCapture() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden border-none shadow-lg">
              <CardContent className="p-0">
                <div className="bg-miami-pink/10 p-8">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-white rounded-full mr-4">
                      <Mail className="h-6 w-6 text-miami-pink" />
                    </div>
                    <h2 className="text-2xl font-bold">AI Agent Insider Newsletter</h2>
                  </div>

                  <p className="mb-6">
                    Get weekly insights, tutorials, and industry news about AI agents. Join 10,000+ developers and
                    business leaders staying ahead of the curve.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input type="email" placeholder="you@example.com" className="h-12 bg-white" />
                    <Button className="h-12 whitespace-nowrap">Subscribe Free</Button>
                  </div>

                  <p className="text-xs mt-3 text-muted-foreground">
                    We respect your privacy. Unsubscribe anytime. No spam, ever.
                  </p>
                </div>

                <div className="p-6">
                  <h3 className="font-medium mb-3">What you'll receive:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <ArrowRight className="h-4 w-4 text-miami-pink mr-2 mt-1" />
                      <span>Weekly AI agent tutorials and code snippets</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="h-4 w-4 text-miami-pink mr-2 mt-1" />
                      <span>Early access to new courses and workshops</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="h-4 w-4 text-miami-pink mr-2 mt-1" />
                      <span>Exclusive discounts and special offers</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="h-4 w-4 text-miami-pink mr-2 mt-1" />
                      <span>Industry insights and case studies</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Free Resources */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden border-none shadow-lg">
              <CardContent className="p-0">
                <div className="bg-miami-teal/10 p-8">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-white rounded-full mr-4">
                      <Download className="h-6 w-6 text-miami-teal" />
                    </div>
                    <h2 className="text-2xl font-bold">Free Learning Resources</h2>
                  </div>

                  <p className="mb-6">
                    Download these free resources to jumpstart your AI agent journey. No signup required, instant access
                    to valuable learning materials.
                  </p>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card className="card-hover">
                      <CardContent className="p-4">
                        <div className="flex items-start">
                          <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                            <FileText className="h-5 w-5 text-miami-pink" />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm">Framework Comparison Guide</h3>
                            <p className="text-xs text-muted-foreground mb-2">LangChain vs LangGraph vs OpenAI SDK</p>
                            <Button variant="link" className="text-miami-pink p-0 h-auto text-xs">
                              Download PDF
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="card-hover">
                      <CardContent className="p-4">
                        <div className="flex items-start">
                          <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                            <FileText className="h-5 w-5 text-miami-pink" />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm">AI Agent Quickstart Guide</h3>
                            <p className="text-xs text-muted-foreground mb-2">Build your first agent in 30 minutes</p>
                            <Button variant="link" className="text-miami-pink p-0 h-auto text-xs">
                              Download PDF
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="card-hover">
                      <CardContent className="p-4">
                        <div className="flex items-start">
                          <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                            <Calendar className="h-5 w-5 text-miami-pink" />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm">Free Intro Webinar</h3>
                            <p className="text-xs text-muted-foreground mb-2">Live demo and Q&A session</p>
                            <Button variant="link" className="text-miami-pink p-0 h-auto text-xs">
                              Register Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="card-hover">
                      <CardContent className="p-4">
                        <div className="flex items-start">
                          <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                            <FileText className="h-5 w-5 text-miami-pink" />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm">Industry Use Cases</h3>
                            <p className="text-xs text-muted-foreground mb-2">10 real-world AI agent applications</p>
                            <Button variant="link" className="text-miami-pink p-0 h-auto text-xs">
                              Download PDF
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="mt-6 text-center">
                    <Button className="w-full sm:w-auto">Access All Free Resources</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

