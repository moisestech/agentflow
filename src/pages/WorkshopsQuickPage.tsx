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

export default function WorkshopsQuickPage() {
  const workshopTabs = [
    {
      id: "upcoming",
      label: "Upcoming Workshops",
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

  const workshops = [
    {
      title: "Building Your First RAG Agent",
      description: "Learn how to build a Retrieval-Augmented Generation agent in just a few hours",
      image: "/placeholder.svg?height=300&width=500",
      level: "Beginner",
      date: "June 10, 2025",
      time: "1:00 PM - 3:00 PM EST",
      price: "$49",
      instructor: "Tad Duval",
      topics: [
        "RAG fundamentals",
        "Vector databases",
        "Prompt engineering",
        "Context window management",
        "Evaluation techniques",
      ],
      popular: true,
    },
    {
      title: "LangSmith Debugging Masterclass",
      description: "Master the art of debugging and optimizing your AI agents with LangSmith",
      image: "/placeholder.svg?height=300&width=500",
      level: "Intermediate",
      date: "June 17, 2025",
      time: "1:00 PM - 3:00 PM EST",
      price: "$59",
      instructor: "Sarah Johnson",
      topics: [
        "Trace logging",
        "Prompt & model repository",
        "Evaluation & feedback",
        "Metrics & monitoring",
        "Performance optimization",
      ],
      popular: false,
    },
    {
      title: "Multi-Agent Communication Patterns",
      description: "Explore patterns for creating systems of agents that can communicate effectively",
      image: "/placeholder.svg?height=300&width=500",
      level: "Advanced",
      date: "June 24, 2025",
      time: "1:00 PM - 3:00 PM EST",
      price: "$69",
      instructor: "Michael Chen",
      topics: [
        "Agent communication protocols",
        "Message passing",
        "Shared memory",
        "Coordination mechanisms",
        "Conflict resolution",
      ],
      popular: false,
    },
    {
      title: "AI Agent Testing Strategies",
      description: "Learn how to effectively test and evaluate your AI agents",
      image: "/placeholder.svg?height=300&width=500",
      level: "Intermediate",
      date: "July 1, 2025",
      time: "1:00 PM - 3:00 PM EST",
      price: "$59",
      instructor: "David Wilson",
      topics: [
        "Test case design",
        "Automated testing",
        "Evaluation metrics",
        "Regression testing",
        "Performance benchmarking",
      ],
      popular: false,
    },
  ]

  return (
    <>
      <Hero
        title="Quick Workshops"
        subtitle="Focused, hands-on sessions to learn specific AI agent skills in just a few hours"
        badge="2-3 Hour Workshops"
        primaryCTA={{ text: "Browse Workshops", href: "#workshops" }}
        secondaryCTA={{ text: "Request Information", href: "#contact" }}
      />

      <Section className="py-28">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <Badge className="mb-4 px-3 py-1 text-base bg-miami-pink text-white">Short & Focused</Badge>
            <h2 className="text-4xl font-bold mb-6">Learn Specific Skills Fast</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our quick workshops are designed to help you master specific AI agent skills in just a few hours. Perfect
              for busy professionals who want to learn new techniques without committing to a longer program.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-3">Time-Efficient</h3>
              <p className="text-muted-foreground">Focused 2-3 hour sessions that fit easily into your busy schedule</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-miami-teal" />
              </div>
              <h3 className="text-xl font-bold mb-3">Targeted Learning</h3>
              <p className="text-muted-foreground">
                Each workshop focuses on a specific skill or technique you can apply immediately
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-3">Practical Exercises</h3>
              <p className="text-muted-foreground">
                Hands-on activities that reinforce learning and build real-world skills
              </p>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden mb-16">
            <Image
              src="/placeholder.svg?height=600&width=1200"
              alt="Quick Workshops"
              width={1200}
              height={600}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
              <div className="p-10 max-w-xl">
                <Badge className="mb-4 bg-miami-pink text-white">Featured Workshop</Badge>
                <h3 className="text-3xl font-bold text-white mb-4">Building Your First RAG Agent</h3>
                <p className="text-white/90 mb-6">
                  Learn how to build a Retrieval-Augmented Generation agent in just a few hours with our most popular
                  quick workshop.
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>June 10, 2025</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>2 hours</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>Beginner Friendly</span>
                  </div>
                </div>
                <PrimaryCTA href="/workshops/rag-agent">Register Now</PrimaryCTA>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="workshops" background="gradient" className="py-28">
        <Container>
          <SectionHeading
            title="Browse Our Workshops"
            subtitle="Find the perfect quick workshop for your skill level and interests"
          />

          <div className="mt-16">
            <Tabs defaultValue="upcoming" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
                {workshopTabs.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id} className="flex items-center gap-2">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="upcoming" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {workshops.map((workshop, index) => (
                    <Card key={index} popular={workshop.popular}>
                      <div className="p-0">
                        <div className="h-48 bg-gray-100 relative">
                          <Image
                            src={workshop.image || "/placeholder.svg"}
                            alt={workshop.title}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <Badge
                              className={
                                workshop.level === "Beginner"
                                  ? "bg-miami-teal text-white"
                                  : workshop.level === "Intermediate"
                                    ? "bg-miami-pink text-white"
                                    : "bg-miami-blue text-white"
                              }
                            >
                              {workshop.level}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-2xl font-bold mb-2">{workshop.title}</h3>
                          <p className="text-muted-foreground mb-4">{workshop.description}</p>

                          <div className="flex flex-wrap gap-4 mb-6">
                            <div className="flex items-center text-sm">
                              <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                              <span>{workshop.date}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Clock className="h-4 w-4 text-miami-pink mr-1" />
                              <span>{workshop.time}</span>
                            </div>
                          </div>

                          <div className="mb-6">
                            <h4 className="font-medium mb-3">What You'll Learn:</h4>
                            <ul className="space-y-2">
                              {workshop.topics.map((topic, i) => (
                                <li key={i} className="flex items-start">
                                  <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                  <span>{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex items-center justify-between mb-6">
                            <div>
                              <span className="text-3xl font-bold">{workshop.price}</span>
                            </div>
                            <div className="flex items-center">
                              <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                                <Image
                                  src="/placeholder.svg?height=32&width=32"
                                  alt={workshop.instructor}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <span className="text-sm">{workshop.instructor}</span>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <PrimaryCTA href={`/workshops/${workshop.title.toLowerCase().replace(/\s+/g, "-")}`}>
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
                  {workshops
                    .filter((w) => w.level === "Beginner")
                    .map((workshop, index) => (
                      <Card key={index} popular={workshop.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={workshop.image || "/placeholder.svg"}
                              alt={workshop.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-teal text-white">{workshop.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{workshop.title}</h3>
                            <p className="text-muted-foreground mb-4">{workshop.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{workshop.date}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{workshop.time}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="space-y-2">
                                {workshop.topics.map((topic, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{workshop.price}</span>
                              </div>
                              <div className="flex items-center">
                                <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                                  <Image
                                    src="/placeholder.svg?height=32&width=32"
                                    alt={workshop.instructor}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <span className="text-sm">{workshop.instructor}</span>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/workshops/${workshop.title.toLowerCase().replace(/\s+/g, "-")}`}>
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
                  {workshops
                    .filter((w) => w.level === "Intermediate")
                    .map((workshop, index) => (
                      <Card key={index} popular={workshop.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={workshop.image || "/placeholder.svg"}
                              alt={workshop.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-pink text-white">{workshop.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{workshop.title}</h3>
                            <p className="text-muted-foreground mb-4">{workshop.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{workshop.date}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{workshop.time}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="space-y-2">
                                {workshop.topics.map((topic, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{workshop.price}</span>
                              </div>
                              <div className="flex items-center">
                                <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                                  <Image
                                    src="/placeholder.svg?height=32&width=32"
                                    alt={workshop.instructor}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <span className="text-sm">{workshop.instructor}</span>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/workshops/${workshop.title.toLowerCase().replace(/\s+/g, "-")}`}>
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
                  {workshops
                    .filter((w) => w.level === "Advanced")
                    .map((workshop, index) => (
                      <Card key={index} popular={workshop.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={workshop.image || "/placeholder.svg"}
                              alt={workshop.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-blue text-white">{workshop.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{workshop.title}</h3>
                            <p className="text-muted-foreground mb-4">{workshop.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{workshop.date}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{workshop.time}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="space-y-2">
                                {workshop.topics.map((topic, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{workshop.price}</span>
                              </div>
                              <div className="flex items-center">
                                <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                                  <Image
                                    src="/placeholder.svg?height=32&width=32"
                                    alt={workshop.instructor}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <span className="text-sm">{workshop.instructor}</span>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/workshops/${workshop.title.toLowerCase().replace(/\s+/g, "-")}`}>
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
                    <Calendar className="h-8 w-8 text-miami-pink" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Workshop Bundle Deals</h3>
                  <p className="text-muted-foreground">Save when you register for multiple workshops</p>
                </div>

                <div className="space-y-6 mb-8">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">Beginner Bundle</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Register for any 3 beginner workshops and save 20%
                    </p>
                    <div className="flex justify-between items-center">
                      <Badge className="bg-miami-teal text-white">Save 20%</Badge>
                      <SecondaryCTA href="/bundles/beginner" size="sm">
                        View Bundle
                      </SecondaryCTA>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">Advanced Bundle</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Register for any 3 intermediate or advanced workshops and save 25%
                    </p>
                    <div className="flex justify-between items-center">
                      <Badge className="bg-miami-pink text-white">Save 25%</Badge>
                      <SecondaryCTA href="/bundles/advanced" size="sm">
                        View Bundle
                      </SecondaryCTA>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">Complete Bundle</h4>
                    <p className="text-sm text-muted-foreground mb-3">Register for all 6 workshops and save 30%</p>
                    <div className="flex justify-between items-center">
                      <Badge className="bg-miami-blue text-white">Save 30%</Badge>
                      <SecondaryCTA href="/bundles/complete" size="sm">
                        View Bundle
                      </SecondaryCTA>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="contact">
              <SectionHeading
                title="Request Workshop Information"
                subtitle="Get detailed information about our quick workshops"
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
                    <label htmlFor="workshop" className="block text-sm font-medium mb-1">
                      Workshop of Interest
                    </label>
                    <select
                      id="workshop"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink"
                    >
                      <option value="">Select a workshop</option>
                      <option value="rag">Building Your First RAG Agent</option>
                      <option value="langsmith">LangSmith Debugging Masterclass</option>
                      <option value="multi-agent">Multi-Agent Communication Patterns</option>
                      <option value="testing">AI Agent Testing Strategies</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      Questions or Comments
                    </label>
                    <textarea
                      id="message"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink min-h-[100px]"
                      placeholder="Let us know if you have any specific questions about our workshops..."
                    ></textarea>
                  </div>

                  <PrimaryCTA fullWidth>Request Information</PrimaryCTA>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting this form, you agree to our privacy policy and consent to be contacted about our
                    workshops.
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
            <h2 className="text-3xl font-bold mb-6">Ready to Enhance Your AI Skills?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our quick workshops provide the perfect opportunity to learn specific AI agent skills in just a few hours,
              without disrupting your busy schedule.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrimaryCTA href="#workshops" size="lg">
                Browse Workshops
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

