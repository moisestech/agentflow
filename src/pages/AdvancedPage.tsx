"use client"

import { Hero } from "@/src/components/content/Hero"
import { Section } from "@/src/components/layout/Section"
import { Container } from "@/src/components/layout/Container"
import { SyllabusOverview } from "@/src/components/content/SyllabusOverview"
import { DownloadBrochure } from "@/src/components/resources/DownloadBrochure"
import { WebinarSignup } from "@/src/components/resources/WebinarSignup"
import { PrimaryCTA } from "@/src/components/ctas/PrimaryCTA"
import { SecondaryCTA } from "@/src/components/ctas/SecondaryCTA"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card } from "@/src/components/content/Card"
import { Grid } from "@/src/components/ui/grid"
import Image from "next/image"
import { Cpu, Shield, Zap, BarChart3 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { IMAGES } from "@/src/constants/images"

export default function AdvancedPage() {
  // Sample syllabus data
  const syllabusModules = [
    {
      title: "Advanced Agent Architecture",
      description: "Design sophisticated agent systems that can handle complex, multi-step tasks",
      duration: "Week 1-2",
      level: "Advanced",
      topics: [
        "System Architecture Patterns",
        "Agent Orchestration",
        "Distributed Agent Systems",
        "Fault Tolerance",
        "Performance Optimization",
        "Scalability Considerations",
      ],
    },
    {
      title: "OpenAI Agent SDK Mastery",
      description: "Deploy serverless API agents with secure tooling and fine-tuned execution plans",
      duration: "Week 3-4",
      level: "Advanced",
      topics: [
        "Agent Configuration",
        "Tool Development",
        "Handoffs & Delegation",
        "Guardrails Implementation",
        "Tracing & Observability",
        "Production Deployment",
      ],
    },
    {
      title: "Enterprise-Grade Security & Compliance",
      description: "Implement robust security measures and ensure compliance with regulations",
      duration: "Week 5-6",
      level: "Advanced",
      topics: [
        "Security Best Practices",
        "Data Privacy",
        "Prompt Injection Prevention",
        "Compliance Frameworks",
        "Audit Logging",
        "Ethical Considerations",
      ],
    },
    {
      title: "Capstone Project: Enterprise Agent System",
      description: "Build a complete enterprise-grade agent system that solves real-world business problems",
      duration: "Week 7-10",
      level: "Advanced",
      topics: [
        "Project Planning",
        "System Architecture",
        "Implementation",
        "Testing & Validation",
        "Deployment",
        "Documentation & Handoff",
      ],
    },
  ]

  return (
    <>
      <Hero
        title="AI Agent Architecture"
        subtitle="Design and deploy sophisticated agent systems at scale for enterprise applications"
        badge="Advanced Program"
        primaryCTA={{ text: "Enroll Now", href: "/enroll/advanced" }}
        secondaryCTA={{ text: "View Syllabus", href: "#syllabus" }}
      />

      <Section className="py-28">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-20">
            <Badge className="mb-4 px-3 py-1 text-base bg-miami-pink text-white">For Experienced Developers</Badge>
            <h2 className="text-4xl font-bold mb-6">Push the Boundaries of AI Agent Development</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our advanced program is designed for experienced developers ready to architect enterprise-grade agent
              systems that operate at scale with security, reliability, and performance in mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            <Card>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Cpu className="h-8 w-8 text-miami-pink" />
                </div>
                <h3 className="text-xl font-bold mb-3">Enterprise Architecture</h3>
                <p className="text-muted-foreground">
                  Design scalable, fault-tolerant agent systems for enterprise applications
                </p>
              </div>
            </Card>

            <Card>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-miami-teal" />
                </div>
                <h3 className="text-xl font-bold mb-3">Security & Compliance</h3>
                <p className="text-muted-foreground">
                  Implement robust security measures and ensure regulatory compliance
                </p>
              </div>
            </Card>

            <Card>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="h-8 w-8 text-miami-pink" />
                </div>
                <h3 className="text-xl font-bold mb-3">Performance Optimization</h3>
                <p className="text-muted-foreground">
                  Optimize for speed, cost, and reliability in production environments
                </p>
              </div>
            </Card>

            <Card>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BarChart3 className="h-8 w-8 text-miami-teal" />
                </div>
                <h3 className="text-xl font-bold mb-3">Advanced Monitoring</h3>
                <p className="text-muted-foreground">Implement comprehensive monitoring and observability solutions</p>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      <Section background="gradient" className="py-28">
        <Container>
          <Grid cols={2} gap="lg">
            <div className="relative">
              <div className="absolute -z-10 -top-10 -left-10 w-64 h-64 bg-miami-pink/10 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-miami-teal/10 rounded-full blur-3xl"></div>

              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/20">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="Enterprise Agent Architecture"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>

              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Advanced Techniques"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="pl-8">
              <SectionHeading
                title="Master Enterprise-Grade Agent Development"
                subtitle="Build systems that scale to millions of users with reliability and security"
                centered={false}
              />

              <div className="space-y-6 mt-8 mb-10">
                <div className="flex items-start p-5 bg-white rounded-xl shadow-md">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                      <span className="text-miami-pink font-bold">01</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Advanced System Architecture</h3>
                    <p className="text-muted-foreground">
                      Design multi-agent systems with sophisticated communication patterns, delegation, and
                      orchestration
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-5 bg-white rounded-xl shadow-md">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                      <span className="text-miami-pink font-bold">02</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Security & Compliance</h3>
                    <p className="text-muted-foreground">
                      Implement robust security measures, prevent prompt injection, and ensure compliance with
                      regulations
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-5 bg-white rounded-xl shadow-md">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                      <span className="text-miami-pink font-bold">03</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Performance Optimization</h3>
                    <p className="text-muted-foreground">
                      Optimize for speed, cost, and reliability in production environments with advanced techniques
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <PrimaryCTA href="/enroll/advanced" size="lg">
                  Apply for Advanced Program
                </PrimaryCTA>
              </div>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section id="syllabus" background="light" className="py-28">
        <Container>
          <SectionHeading
            title="Advanced Program Curriculum"
            subtitle="A 10-week journey to mastering enterprise-grade AI agent architecture"
          />

          <div className="mt-16 mb-16">
            <SyllabusOverview modules={syllabusModules} />
          </div>

          <div className="mt-16 bg-white p-8 rounded-xl shadow-lg border border-gray-100 max-w-3xl mx-auto">
            <div className="text-center mb-6">
              <Badge className="mb-2 bg-miami-pink text-white">Limited Enrollment</Badge>
              <h3 className="text-2xl font-bold mb-2">Apply for the Advanced Program</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Due to the intensive nature of this program, we limit enrollment to ensure personalized attention and
                feedback.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-3">
                  <div className="w-8 h-8 rounded-full bg-miami-pink/10 flex items-center justify-center">
                    <span className="text-miami-pink font-bold">✓</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">1:1 Mentorship</h4>
                  <p className="text-sm text-muted-foreground">Weekly sessions with experienced AI engineers</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mr-3">
                  <div className="w-8 h-8 rounded-full bg-miami-pink/10 flex items-center justify-center">
                    <span className="text-miami-pink font-bold">✓</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">Code Reviews</h4>
                  <p className="text-sm text-muted-foreground">Detailed feedback on your projects and code</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mr-3">
                  <div className="w-8 h-8 rounded-full bg-miami-pink/10 flex items-center justify-center">
                    <span className="text-miami-pink font-bold">✓</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">Private Community</h4>
                  <p className="text-sm text-muted-foreground">Access to our advanced developer community</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mr-3">
                  <div className="w-8 h-8 rounded-full bg-miami-pink/10 flex items-center justify-center">
                    <span className="text-miami-pink font-bold">✓</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">Job Placement</h4>
                  <p className="text-sm text-muted-foreground">Support for finding AI agent engineering roles</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <PrimaryCTA href="/apply/advanced" size="lg">
                Apply Now
              </PrimaryCTA>
              <p className="text-sm text-muted-foreground mt-4">
                Applications are reviewed on a rolling basis. Next cohort starts August 1, 2025.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-28">
        <Container>
          <SectionHeading
            title="Enterprise Case Studies"
            subtitle="Real-world applications of advanced AI agent architecture"
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
              <div className="h-48 bg-gray-100 relative">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Financial Services Case Study"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-miami-pink text-white">Financial Services</Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Automated Risk Assessment</h3>
                <p className="text-muted-foreground mb-4">
                  How a major bank implemented an AI agent system to analyze risk factors and make lending decisions.
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm font-medium text-miami-pink">ROI: 320%</span>
                  </div>
                  <SecondaryCTA href="/case-studies/financial">Read Case Study</SecondaryCTA>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
              <div className="h-48 bg-gray-100 relative">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Healthcare Case Study"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-miami-teal text-white">Healthcare</Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Patient Care Coordination</h3>
                <p className="text-muted-foreground mb-4">
                  A hospital network's implementation of AI agents to coordinate patient care across departments.
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm font-medium text-miami-teal">ROI: 280%</span>
                  </div>
                  <SecondaryCTA href="/case-studies/healthcare">Read Case Study</SecondaryCTA>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
              <div className="h-48 bg-gray-100 relative">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Manufacturing Case Study"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-miami-pink text-white">Manufacturing</Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Supply Chain Optimization</h3>
                <p className="text-muted-foreground mb-4">
                  How a global manufacturer used AI agents to predict disruptions and optimize their supply chain.
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm font-medium text-miami-pink">ROI: 410%</span>
                  </div>
                  <SecondaryCTA href="/case-studies/manufacturing">Read Case Study</SecondaryCTA>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="accent" className="py-24">
        <Container>
          <Grid cols={2} gap="lg">
            <DownloadBrochure
              title="AI Agent Architecture Program Guide"
              description="Download our comprehensive program guide with full curriculum details, pricing, and application process."
              fileUrl="#"
              fileName="AI-Agent-Architecture-Guide.pdf"
            />

            <WebinarSignup
              title="Enterprise-Grade Agent Systems"
              date="August 5, 2025"
              time="1:00 PM EST"
              duration="90 minutes"
              speaker="Tad Duval & Enterprise Panel"
              level="Advanced"
              description="Join this free webinar to learn about designing and implementing enterprise-grade AI agent systems at scale."
            />
          </Grid>
        </Container>
      </Section>
    </>
  )
}

