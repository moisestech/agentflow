"use client"

import { Hero } from "@/src/components/content/Hero"
import { Section } from "@/src/components/layout/Section"
import { Container } from "@/src/components/layout/Container"
import { SyllabusOverview } from "@/src/components/content/SyllabusOverview"
import { Testimonial } from "@/src/components/content/Testimonial"
import { DownloadBrochure } from "@/src/components/resources/DownloadBrochure"
import { WebinarSignup } from "@/src/components/resources/WebinarSignup"
import { PrimaryCTA } from "@/src/components/ctas/PrimaryCTA"
import { SecondaryCTA } from "@/src/components/ctas/SecondaryCTA"
import { SectionHeading } from "@/components/ui/section-heading"
import { Grid } from "@/src/components/ui/grid"
import Image from "next/image"
import { Database, LineChart, GitBranch } from "lucide-react"
import { IMAGES } from "@/src/constants/images"

export default function IntermediatePage() {
  // Sample syllabus data
  const syllabusModules = [
    {
      title: "Advanced LangChain Patterns",
      description: "Master complex LangChain patterns and architectures for sophisticated agents",
      duration: "Week 1-2",
      level: "Intermediate",
      topics: [
        "Advanced Chain Composition",
        "Custom Chain Development",
        "Complex Memory Systems",
        "Retrieval-Augmented Generation",
        "Structured Output Parsing",
        "Error Handling and Fallbacks",
      ],
    },
    {
      title: "LangGraph for Complex Workflows",
      description: "Design stateful, controllable agent workflows using LangGraph",
      duration: "Week 3-4",
      level: "Intermediate",
      topics: [
        "Graph Nodes & Edges",
        "Control Flow",
        "Stateful Memory",
        "Multi-Actor Systems",
        "Human-in-the-Loop Design",
        "Reliability Patterns",
      ],
    },
    {
      title: "LangSmith for Debugging & Monitoring",
      description: "Implement professional debugging, testing, and monitoring for your AI applications",
      duration: "Week 5-6",
      level: "Intermediate",
      topics: [
        "Trace Logging",
        "Prompt & Model Repository",
        "Evaluation & Feedback",
        "Metrics & Monitoring",
        "Dataset Testing",
        "Performance Optimization",
      ],
    },
    {
      title: "Capstone Project: Multi-Tool Agent",
      description: "Build a complete multi-tool agent that solves real-world problems",
      duration: "Week 7-8",
      level: "Intermediate",
      topics: [
        "Project Planning",
        "Tool Integration",
        "Workflow Design",
        "Testing & Evaluation",
        "Deployment",
        "Documentation",
      ],
    },
  ]

  // Sample testimonials
  const testimonials = [
    {
      name: "David Wilson",
      role: "Senior Developer",
      image: "/placeholder.svg?height=80&width=80",
      course: "Advanced Agent Development",
      quote:
        "This course took my AI skills to the next level. The LangGraph and LangSmith sections were particularly valuable for building complex, reliable agent systems.",
      rating: 5,
    },
    {
      name: "Priya Patel",
      role: "AI Engineer",
      image: "/placeholder.svg?height=80&width=80",
      course: "Advanced Agent Development",
      quote:
        "The hands-on approach with real-world examples made complex concepts accessible. I'm now confidently building multi-agent systems that I couldn't have attempted before.",
      rating: 5,
    },
  ]

  return (
    <>
      <Hero
        title="Advanced Agent Development"
        subtitle="Take your skills to the next level with complex workflows, multi-agent systems, and production deployment"
        badge="Intermediate Program"
        primaryCTA={{ text: "Enroll Now", href: "/enroll/intermediate" }}
        secondaryCTA={{ text: "View Syllabus", href: "#syllabus" }}
      />

      <Section className="py-24">
        <Container>
          <Grid cols={2} gap="lg">
            <div>
              <SectionHeading
                title="Level Up Your Agent Skills"
                subtitle="For developers ready to build sophisticated AI systems"
                centered={false}
              />

              <p className="text-lg mb-8 leading-relaxed">
                Our Advanced Agent Development program is designed for developers who have basic AI experience and want
                to master complex workflows, multi-agent systems, and production deployment strategies.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start p-4 bg-miami-pink/5 rounded-lg border border-miami-pink/10">
                  <div className="p-3 bg-white rounded-lg shadow-sm mr-4 flex-shrink-0">
                    <GitBranch className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Master LangGraph</h3>
                    <p className="text-muted-foreground">
                      Create directed, multi-branching graphs of agents and tools using persistent memory flows
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-4 bg-miami-teal/5 rounded-lg border border-miami-teal/10">
                  <div className="p-3 bg-white rounded-lg shadow-sm mr-4 flex-shrink-0">
                    <LineChart className="h-6 w-6 text-miami-teal" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Debug with LangSmith</h3>
                    <p className="text-muted-foreground">
                      Track agent executions with traces, steps, and observability pipelines
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-4 bg-miami-pink/5 rounded-lg border border-miami-pink/10">
                  <div className="p-3 bg-white rounded-lg shadow-sm mr-4 flex-shrink-0">
                    <Database className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Advanced Memory Systems</h3>
                    <p className="text-muted-foreground">
                      Implement sophisticated memory architectures for context-aware agents
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <PrimaryCTA href="/enroll/intermediate" size="lg">
                  Start Your Journey
                </PrimaryCTA>
                <SecondaryCTA href="#syllabus" size="lg">
                  View Full Curriculum
                </SecondaryCTA>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-miami-pink/10 to-miami-teal/10 rounded-full blur-3xl opacity-50"></div>
              <div className="relative rounded-xl overflow-hidden shadow-xl border border-gray-100">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="Advanced Agent Development"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">Watch the Course Preview</h3>
                    <p className="text-white/80 mb-4">See what you'll learn in our intermediate program</p>
                    <PrimaryCTA>Watch Video</PrimaryCTA>
                  </div>
                </div>
              </div>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section id="syllabus" background="light" className="py-24">
        <Container>
          <SectionHeading
            title="Program Curriculum"
            subtitle="An 8-week journey to mastering advanced AI agent development"
          />

          <div className="mt-16 mb-16">
            <SyllabusOverview modules={syllabusModules} />
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block p-8 bg-white rounded-xl shadow-lg border border-gray-100 max-w-2xl">
              <h3 className="text-2xl font-bold mb-4">Ready to Take Your Skills to the Next Level?</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Join our intermediate program and master the tools and techniques for building sophisticated AI agents.
              </p>
              <PrimaryCTA href="/enroll/intermediate" size="lg">
                Enroll Now
              </PrimaryCTA>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-24">
        <Container>
          <SectionHeading
            title="What You'll Build"
            subtitle="Real-world projects that showcase your advanced agent development skills"
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-miami-pink to-miami-teal rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-white rounded-xl overflow-hidden shadow-lg">
                <div className="h-64 bg-gray-100 relative">
                  <Image
                    src="/placeholder.svg?height=400&width=600"
                    alt="Research Assistant Agent"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Research Assistant Agent</h3>
                  <p className="text-muted-foreground mb-4">
                    Build an agent that can research topics, synthesize information, and generate reports using multiple
                    tools and APIs.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-miami-pink/10 text-miami-pink text-xs rounded-full">LangChain</span>
                    <span className="px-2 py-1 bg-miami-teal/10 text-miami-teal text-xs rounded-full">LangGraph</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Vector Search</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Web Scraping</span>
                  </div>
                  <SecondaryCTA href="/projects/research-assistant">View Project Details</SecondaryCTA>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-miami-pink to-miami-teal rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-white rounded-xl overflow-hidden shadow-lg">
                <div className="h-64 bg-gray-100 relative">
                  <Image
                    src="/placeholder.svg?height=400&width=600"
                    alt="Multi-Agent Collaboration System"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Multi-Agent Collaboration System</h3>
                  <p className="text-muted-foreground mb-4">
                    Create a system of specialized agents that can collaborate to solve complex problems through message
                    passing and shared memory.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-miami-pink/10 text-miami-pink text-xs rounded-full">LangGraph</span>
                    <span className="px-2 py-1 bg-miami-teal/10 text-miami-teal text-xs rounded-full">LangSmith</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      Agent Communication
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Memory Systems</span>
                  </div>
                  <SecondaryCTA href="/projects/multi-agent-system">View Project Details</SecondaryCTA>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="gradient" className="py-24">
        <Container>
          <SectionHeading
            title="Student Success Stories"
            subtitle="Hear from developers who have completed our intermediate program"
          />

          <div className="mt-16 mb-8">
            <Grid cols={2} gap="lg">
              {testimonials.map((testimonial, index) => (
                <Testimonial key={index} {...testimonial} />
              ))}
            </Grid>
          </div>

          <div className="mt-16 p-8 bg-white rounded-xl shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <Image src="/placeholder.svg?height=128&width=128" alt="Instructor" fill className="object-cover" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">A Message from Your Instructor</h3>
                <p className="text-lg italic mb-4">
                  "In the intermediate program, we'll dive deep into the tools and techniques that make AI agents truly
                  powerful. You'll learn how to build systems that can reason, plan, and execute complex tasks with
                  minimal human intervention."
                </p>
                <p className="font-medium">Tad Duval, Lead Instructor</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="accent" className="py-24">
        <Container>
          <Grid cols={2} gap="lg">
            <DownloadBrochure
              title="Advanced Agent Development Brochure"
              description="Download our comprehensive program guide with full curriculum details, pricing, and FAQs."
              fileUrl="#"
              fileName="Advanced-Agent-Development-Brochure.pdf"
            />

            <WebinarSignup
              title="LangGraph for Complex Workflows"
              date="July 10, 2025"
              time="2:00 PM EST"
              duration="60 minutes"
              speaker="Tad Duval"
              level="Intermediate"
              description="Join this free webinar to learn how LangGraph enables sophisticated agent workflows and get a preview of our intermediate program."
            />
          </Grid>
        </Container>
      </Section>
    </>
  )
}

