"use client"

import { Hero } from "@/src/components/content/Hero"
import { Section } from "@/src/components/layout/Section"
import { Container } from "@/src/components/layout/Container"
import { SectionHeading } from "@/components/ui/section-heading"
import { Grid } from "@/src/components/ui/grid"
import { Card } from "@/src/components/content/Card"
import { PrimaryCTA } from "@/src/components/ctas/PrimaryCTA"
import { SecondaryCTA } from "@/src/components/ctas/SecondaryCTA"
import Image from "next/image"
import { Calendar, Clock, Users, Award, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IMAGES } from "@/src/constants/images"

export default function WorkshopsBootcampsPage() {
  const bootcampTabs = [
    {
      id: "upcoming",
      label: "Upcoming Bootcamps",
      icon: <Calendar className="h-4 w-4" />,
    },
    {
      id: "beginner",
      label: "Beginner",
      icon: <Users className="h-4 w-4" />,
    },
    {
      id: "intermediate",
      label: "Intermediate",
      icon: <Award className="h-4 w-4" />,
    },
    {
      id: "advanced",
      label: "Advanced",
      icon: <Award className="h-4 w-4" />,
    },
  ]

  const bootcamps = [
    {
      title: "LangChain Fundamentals Bootcamp",
      description: "Master the core components of LangChain to build flexible, powerful AI applications",
      image: "/placeholder.svg?height=300&width=500",
      level: "Beginner-Intermediate",
      date: "July 5, 2025",
      time: "9:00 AM - 5:00 PM EST",
      price: "$199",
      instructor: "Tad Duval",
      topics: [
        "Prompt Templates",
        "Chains & Sequences",
        "Memory Systems",
        "Tool Integration",
        "Retrieval-Augmented Generation",
        "Agent Frameworks",
      ],
      popular: true,
    },
    {
      title: "LangGraph Advanced Workflows",
      description: "Design stateful, controllable agent workflows using LangGraph's graph-based orchestration",
      image: "/placeholder.svg?height=300&width=500",
      level: "Intermediate-Advanced",
      date: "July 12, 2025",
      time: "9:00 AM - 5:00 PM EST",
      price: "$249",
      instructor: "Sarah Johnson",
      topics: [
        "Graph Nodes & Edges",
        "Control Flow",
        "Stateful Memory",
        "Multi-Actor Systems",
        "Human-in-the-Loop Design",
        "Reliability Patterns",
      ],
      popular: false,
    },
    {
      title: "Enterprise Agent Architecture",
      description: "Learn how to design and implement enterprise-grade AI agent systems at scale",
      image: "/placeholder.svg?height=300&width=500",
      level: "Advanced",
      date: "July 19, 2025",
      time: "9:00 AM - 5:00 PM EST",
      price: "$299",
      instructor: "Michael Chen",
      topics: [
        "System Architecture Patterns",
        "Agent Orchestration",
        "Distributed Agent Systems",
        "Fault Tolerance",
        "Performance Optimization",
        "Scalability Considerations",
      ],
      popular: false,
    },
    {
      title: "AI Agent Security & Compliance",
      description: "Implement robust security measures and ensure compliance with regulations",
      image: "/placeholder.svg?height=300&width=500",
      level: "Intermediate-Advanced",
      date: "July 26, 2025",
      time: "9:00 AM - 5:00 PM EST",
      price: "$249",
      instructor: "David Wilson",
      topics: [
        "Security Best Practices",
        "Data Privacy",
        "Prompt Injection Prevention",
        "Compliance Frameworks",
        "Audit Logging",
        "Ethical Considerations",
      ],
      popular: false,
    },
  ]

  return (
    <>
      <Hero
        title="Intensive Bootcamps"
        subtitle="Deep-dive, full-day immersive experiences to master complex AI agent concepts"
        badge="Full-Day Bootcamps"
        primaryCTA={{ text: "Browse Bootcamps", href: "#bootcamps" }}
        secondaryCTA={{ text: "Request Information", href: "#contact" }}
      />

      <Section className="py-28">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <Badge className="mb-4 px-3 py-1 text-base bg-miami-pink text-white">1-Day Intensive</Badge>
            <h2 className="text-4xl font-bold mb-6">Immersive Learning Experiences</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our intensive bootcamps provide a deep dive into specific AI agent topics, allowing you to master complex
              concepts and techniques in a single day of focused, hands-on learning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-3">Full-Day Immersion</h3>
              <p className="text-muted-foreground">
                Dive deep into a specific topic with 6-8 hours of intensive, focused learning
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-miami-teal" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Instruction</h3>
              <p className="text-muted-foreground">
                Learn directly from industry experts with extensive experience in AI agent development
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-3">Hands-On Projects</h3>
              <p className="text-muted-foreground">
                Apply what you learn through practical exercises and real-world projects
              </p>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden mb-16">
            <Image
              src="/placeholder.svg?height=600&width=1200"
              alt="Intensive Bootcamps"
              width={1200}
              height={600}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
              <div className="p-10 max-w-xl">
                <Badge className="mb-4 bg-miami-pink text-white">Featured Bootcamp</Badge>
                <h3 className="text-3xl font-bold text-white mb-4">LangChain Fundamentals</h3>
                <p className="text-white/90 mb-6">
                  Our most popular bootcamp for mastering the core components of LangChain to build powerful AI
                  applications.
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>July 5, 2025</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>Full Day (8 hours)</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>Limited to 30 Participants</span>
                  </div>
                </div>
                <PrimaryCTA href="/bootcamps/langchain-fundamentals">Learn More</PrimaryCTA>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="bootcamps" background="gradient" className="py-28">
        <Container>
          <SectionHeading
            title="Browse Our Bootcamps"
            subtitle="Find the perfect intensive learning experience for your skill level and goals"
          />

          <div className="mt-16">
            <Tabs defaultValue="upcoming" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
                {bootcampTabs.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id} className="flex items-center gap-2">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="upcoming" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {bootcamps.map((bootcamp, index) => (
                    <Card key={index} popular={bootcamp.popular}>
                      <div className="p-0">
                        <div className="h-48 bg-gray-100 relative">
                          <Image
                            src={bootcamp.image || "/placeholder.svg"}
                            alt={bootcamp.title}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <Badge
                              className={
                                bootcamp.level.includes("Beginner")
                                  ? "bg-miami-teal text-white"
                                  : bootcamp.level.includes("Intermediate")
                                    ? "bg-miami-pink text-white"
                                    : "bg-miami-blue text-white"
                              }
                            >
                              {bootcamp.level}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-2xl font-bold mb-2">{bootcamp.title}</h3>
                          <p className="text-muted-foreground mb-4">{bootcamp.description}</p>

                          <div className="flex flex-wrap gap-4 mb-6">
                            <div className="flex items-center text-sm">
                              <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                              <span>{bootcamp.date}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Clock className="h-4 w-4 text-miami-pink mr-1" />
                              <span>{bootcamp.time}</span>
                            </div>
                          </div>

                          <div className="mb-6">
                            <h4 className="font-medium mb-3">What You'll Learn:</h4>
                            <ul className="grid grid-cols-2 gap-2">
                              {bootcamp.topics.map((topic, i) => (
                                <li key={i} className="flex items-start">
                                  <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                  <span className="text-sm">{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex items-center justify-between mb-6">
                            <div>
                              <span className="text-3xl font-bold">{bootcamp.price}</span>
                            </div>
                            <div className="flex items-center">
                              <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                                <Image
                                  src="/placeholder.svg?height=32&width=32"
                                  alt={bootcamp.instructor}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <span className="text-sm">{bootcamp.instructor}</span>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <PrimaryCTA href={`/bootcamps/${bootcamp.title.toLowerCase().replace(/\s+/g, "-")}`}>
                              Register Now
                            </PrimaryCTA>
                            <SecondaryCTA href="#contact">Request Info</SecondaryCTA>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="beginner" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {bootcamps
                    .filter((b) => b.level.includes("Beginner"))
                    .map((bootcamp, index) => (
                      <Card key={index} popular={bootcamp.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={bootcamp.image || "/placeholder.svg"}
                              alt={bootcamp.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-teal text-white">{bootcamp.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{bootcamp.title}</h3>
                            <p className="text-muted-foreground mb-4">{bootcamp.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{bootcamp.date}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{bootcamp.time}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="grid grid-cols-2 gap-2">
                                {bootcamp.topics.map((topic, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span className="text-sm">{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{bootcamp.price}</span>
                              </div>
                              <div className="flex items-center">
                                <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                                  <Image
                                    src="/placeholder.svg?height=32&width=32"
                                    alt={bootcamp.instructor}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <span className="text-sm">{bootcamp.instructor}</span>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/bootcamps/${bootcamp.title.toLowerCase().replace(/\s+/g, "-")}`}>
                                Register Now
                              </PrimaryCTA>
                              <SecondaryCTA href="#contact">Request Info</SecondaryCTA>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="intermediate" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {bootcamps
                    .filter((b) => b.level.includes("Intermediate"))
                    .map((bootcamp, index) => (
                      <Card key={index} popular={bootcamp.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={bootcamp.image || "/placeholder.svg"}
                              alt={bootcamp.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-pink text-white">{bootcamp.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{bootcamp.title}</h3>
                            <p className="text-muted-foreground mb-4">{bootcamp.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{bootcamp.date}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{bootcamp.time}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="grid grid-cols-2 gap-2">
                                {bootcamp.topics.map((topic, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span className="text-sm">{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{bootcamp.price}</span>
                              </div>
                              <div className="flex items-center">
                                <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                                  <Image
                                    src="/placeholder.svg?height=32&width=32"
                                    alt={bootcamp.instructor}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <span className="text-sm">{bootcamp.instructor}</span>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/bootcamps/${bootcamp.title.toLowerCase().replace(/\s+/g, "-")}`}>
                                Register Now
                              </PrimaryCTA>
                              <SecondaryCTA href="#contact">Request Info</SecondaryCTA>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {bootcamps
                    .filter((b) => b.level.includes("Advanced"))
                    .map((bootcamp, index) => (
                      <Card key={index} popular={bootcamp.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={bootcamp.image || "/placeholder.svg"}
                              alt={bootcamp.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-blue text-white">{bootcamp.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{bootcamp.title}</h3>
                            <p className="text-muted-foreground mb-4">{bootcamp.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{bootcamp.date}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{bootcamp.time}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="grid grid-cols-2 gap-2">
                                {bootcamp.topics.map((topic, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span className="text-sm">{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{bootcamp.price}</span>
                              </div>
                              <div className="flex items-center">
                                <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                                  <Image
                                    src="/placeholder.svg?height=32&width=32"
                                    alt={bootcamp.instructor}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <span className="text-sm">{bootcamp.instructor}</span>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/bootcamps/${bootcamp.title.toLowerCase().replace(/\s+/g, "-")}`}>
                                Register Now
                              </PrimaryCTA>
                              <SecondaryCTA href="#contact">Request Info</SecondaryCTA>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Container>
      </Section>

      <Section className="py-28">
        <Container>
          <Grid cols={2} gap="lg">
            <div className="relative">
              <div className="absolute -z-10 -top-10 -left-10 w-64 h-64 bg-miami-pink/10 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-miami-teal/10 rounded-full blur-3xl"></div>

              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 p-8">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-miami-pink" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Meet Our Instructors</h3>
                  <p className="text-muted-foreground">Learn from industry experts with extensive experience</p>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-3">
                      <Image src="/placeholder.svg?height=96&width=96" alt="Tad Duval" fill className="object-cover" />
                    </div>
                    <h4 className="font-bold">Tad Duval</h4>
                    <p className="text-xs text-muted-foreground">Lead Instructor</p>
                    <p className="text-sm mt-2">Former AI Research Lead with 15+ years of experience</p>
                  </div>

                  <div className="text-center">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-3">
                      <Image
                        src="/placeholder.svg?height=96&width=96"
                        alt="Sarah Johnson"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h4 className="font-bold">Sarah Johnson</h4>
                    <p className="text-xs text-muted-foreground">Senior Instructor</p>
                    <p className="text-sm mt-2">AI Engineer specializing in LangGraph and complex workflows</p>
                  </div>
                </div>

                <div className="text-center">
                  <SecondaryCTA href="/instructors">Meet All Instructors</SecondaryCTA>
                </div>
              </div>
            </div>

            <div id="contact">
              <SectionHeading
                title="Request Bootcamp Information"
                subtitle="Get detailed information about our intensive bootcamps"
                centered={false}
              />

              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mt-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium mb-1">
                        First Name
                      </label>
                      <input
                        id="firstName"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium mb-1">
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink"
                        placeholder="Smith"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink"
                      placeholder="john.smith@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="bootcamp" className="block text-sm font-medium mb-1">
                      Bootcamp of Interest
                    </label>
                    <select
                      id="bootcamp"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink"
                    >
                      <option value="">Select a bootcamp</option>
                      <option value="langchain">LangChain Fundamentals Bootcamp</option>
                      <option value="langgraph">LangGraph Advanced Workflows</option>
                      <option value="enterprise">Enterprise Agent Architecture</option>
                      <option value="security">AI Agent Security & Compliance</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      Questions or Comments
                    </label>
                    <textarea
                      id="message"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink min-h-[100px]"
                      placeholder="Let us know if you have any specific questions about our bootcamps..."
                    ></textarea>
                  </div>

                  <PrimaryCTA fullWidth>Request Information</PrimaryCTA>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting this form, you agree to our privacy policy and consent to be contacted about our
                    bootcamps.
                  </p>
                </form>
              </div>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section background="accent" className="py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Level Up Your AI Skills?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our intensive bootcamps provide the perfect opportunity to master complex AI agent concepts in a single
              day of focused, hands-on learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrimaryCTA href="#bootcamps" size="lg">
                Browse Bootcamps
              </PrimaryCTA>
              <SecondaryCTA href="#contact" size="lg">
                Request Information
              </SecondaryCTA>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}

