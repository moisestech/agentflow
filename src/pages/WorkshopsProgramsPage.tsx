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

export default function WorkshopsProgramsPage() {
  const programTabs = [
    {
      id: "all",
      label: "All Programs",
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

  const programs = [
    {
      title: "AI Agent Foundations",
      description: "A comprehensive 8-week program to master the fundamentals of AI agent development",
      image: "/placeholder.svg?height=300&width=500",
      level: "Beginner",
      duration: "8 weeks",
      schedule: "Cohort-based",
      price: "$1,499",
      features: [
        "Live weekly sessions",
        "Hands-on projects",
        "1:1 mentorship",
        "Career support",
        "Certificate of completion",
      ],
      popular: true,
    },
    {
      title: "Advanced Agent Development",
      description: "Take your skills to the next level with this intensive program focused on complex agent systems",
      image: "/placeholder.svg?height=300&width=500",
      level: "Intermediate",
      duration: "10 weeks",
      schedule: "Cohort-based",
      price: "$1,999",
      features: [
        "Advanced techniques",
        "Complex workflows",
        "Multi-agent systems",
        "Production deployment",
        "Industry project",
      ],
      popular: false,
    },
    {
      title: "AI Agent Architecture",
      description: "Master enterprise-grade agent architecture, security, and scalability",
      image: "/placeholder.svg?height=300&width=500",
      level: "Advanced",
      duration: "12 weeks",
      schedule: "Cohort-based",
      price: "$2,499",
      features: [
        "System architecture",
        "Security & compliance",
        "Performance optimization",
        "Enterprise integration",
        "Capstone project",
      ],
      popular: false,
    },
    {
      title: "AI Agent Career Accelerator",
      description: "A complete program designed to help you land a job as an AI agent engineer",
      image: "/placeholder.svg?height=300&width=500",
      level: "All Levels",
      duration: "16 weeks",
      schedule: "Cohort-based",
      price: "$2,999",
      features: [
        "Technical training",
        "Portfolio development",
        "Interview preparation",
        "Resume & LinkedIn review",
        "Job placement support",
      ],
      popular: false,
    },
  ]

  return (
    <>
      <Hero
        title="Comprehensive Programs"
        subtitle="Complete learning journeys with mentorship, projects, and certification"
        badge="Immersive Programs"
        primaryCTA={{ text: "Browse Programs", href: "#programs" }}
        secondaryCTA={{ text: "Request Information", href: "#contact" }}
      />

      <Section className="py-28">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <Badge className="mb-4 px-3 py-1 text-base bg-miami-pink text-white">4-16 Week Programs</Badge>
            <h2 className="text-4xl font-bold mb-6">Complete Learning Journeys</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our comprehensive programs provide a structured path to mastery with expert instruction, hands-on
              projects, and personalized mentorship to accelerate your learning journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-3">Structured Curriculum</h3>
              <p className="text-muted-foreground">
                Carefully designed learning paths that build skills progressively from fundamentals to advanced
                techniques
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-miami-teal" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Mentorship</h3>
              <p className="text-muted-foreground">
                Regular 1:1 sessions with experienced AI engineers who provide personalized guidance and feedback
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-3">Industry-Recognized Certification</h3>
              <p className="text-muted-foreground">
                Earn a certificate that demonstrates your expertise in AI agent development to potential employers
              </p>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden mb-16">
            <Image
              src="/placeholder.svg?height=600&width=1200"
              alt="Comprehensive Programs"
              width={1200}
              height={600}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
              <div className="p-10 max-w-xl">
                <Badge className="mb-4 bg-miami-pink text-white">Featured Program</Badge>
                <h3 className="text-3xl font-bold text-white mb-4">AI Agent Foundations</h3>
                <p className="text-white/90 mb-6">
                  Our most popular program for beginners looking to master the fundamentals of AI agent development.
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>8 Weeks</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>Beginner Friendly</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>Next Cohort: June 15</span>
                  </div>
                </div>
                <PrimaryCTA href="/programs/foundations">Learn More</PrimaryCTA>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="programs" background="gradient" className="py-28">
        <Container>
          <SectionHeading
            title="Browse Our Programs"
            subtitle="Find the perfect program for your skill level and goals"
          />

          <div className="mt-16">
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
                {programTabs.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id} className="flex items-center gap-2">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="all" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {programs.map((program, index) => (
                    <Card key={index} popular={program.popular}>
                      <div className="p-0">
                        <div className="h-48 bg-gray-100 relative">
                          <Image
                            src={program.image || "/placeholder.svg"}
                            alt={program.title}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <Badge
                              className={
                                program.level === "Beginner"
                                  ? "bg-miami-teal text-white"
                                  : program.level === "Intermediate"
                                    ? "bg-miami-pink text-white"
                                    : "bg-miami-blue text-white"
                              }
                            >
                              {program.level}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                          <p className="text-muted-foreground mb-4">{program.description}</p>

                          <div className="flex flex-wrap gap-4 mb-6">
                            <div className="flex items-center text-sm">
                              <Clock className="h-4 w-4 text-miami-pink mr-1" />
                              <span>{program.duration}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                              <span>{program.schedule}</span>
                            </div>
                          </div>

                          <div className="mb-6">
                            <h4 className="font-medium mb-3">What You'll Learn:</h4>
                            <ul className="space-y-2">
                              {program.features.map((feature, i) => (
                                <li key={i} className="flex items-start">
                                  <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex items-center justify-between mb-6">
                            <div>
                              <span className="text-3xl font-bold">{program.price}</span>
                            </div>
                            <Badge variant="outline">Limited Spots</Badge>
                          </div>

                          <div className="flex gap-4">
                            <PrimaryCTA href={`/programs/${program.title.toLowerCase().replace(/\s+/g, "-")}`}>
                              Learn More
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
                  {programs
                    .filter((p) => p.level === "Beginner" || p.level === "All Levels")
                    .map((program, index) => (
                      <Card key={index} popular={program.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={program.image || "/placeholder.svg"}
                              alt={program.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-teal text-white">{program.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                            <p className="text-muted-foreground mb-4">{program.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{program.duration}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{program.schedule}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="space-y-2">
                                {program.features.map((feature, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{program.price}</span>
                              </div>
                              <Badge variant="outline">Limited Spots</Badge>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/programs/${program.title.toLowerCase().replace(/\s+/g, "-")}`}>
                                Learn More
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
                  {programs
                    .filter((p) => p.level === "Intermediate" || p.level === "All Levels")
                    .map((program, index) => (
                      <Card key={index} popular={program.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={program.image || "/placeholder.svg"}
                              alt={program.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-pink text-white">{program.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                            <p className="text-muted-foreground mb-4">{program.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{program.duration}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{program.schedule}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="space-y-2">
                                {program.features.map((feature, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{program.price}</span>
                              </div>
                              <Badge variant="outline">Limited Spots</Badge>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/programs/${program.title.toLowerCase().replace(/\s+/g, "-")}`}>
                                Learn More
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
                  {programs
                    .filter((p) => p.level === "Advanced" || p.level === "All Levels")
                    .map((program, index) => (
                      <Card key={index} popular={program.popular}>
                        <div className="p-0">
                          <div className="h-48 bg-gray-100 relative">
                            <Image
                              src={program.image || "/placeholder.svg"}
                              alt={program.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-miami-blue text-white">{program.level}</Badge>
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                            <p className="text-muted-foreground mb-4">{program.description}</p>

                            <div className="flex flex-wrap gap-4 mb-6">
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{program.duration}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <Calendar className="h-4 w-4 text-miami-pink mr-1" />
                                <span>{program.schedule}</span>
                              </div>
                            </div>

                            <div className="mb-6">
                              <h4 className="font-medium mb-3">What You'll Learn:</h4>
                              <ul className="space-y-2">
                                {program.features.map((feature, i) => (
                                  <li key={i} className="flex items-start">
                                    <CheckCircle2 className="h-4 w-4 text-miami-pink mr-2 mt-1 flex-shrink-0" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <span className="text-3xl font-bold">{program.price}</span>
                              </div>
                              <Badge variant="outline">Limited Spots</Badge>
                            </div>

                            <div className="flex gap-4">
                              <PrimaryCTA href={`/programs/${program.title.toLowerCase().replace(/\s+/g, "-")}`}>
                                Learn More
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
                  <h3 className="text-2xl font-bold mb-2">Program Success Stories</h3>
                  <p className="text-muted-foreground">Hear from graduates who have transformed their careers</p>
                </div>

                <div className="space-y-6 mb-8">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start mb-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3 flex-shrink-0">
                        <Image
                          src="/placeholder.svg?height=48&width=48"
                          alt="Student 1"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold">Michael Chen</h4>
                        <p className="text-xs text-muted-foreground">AI Agent Engineer at Tech Corp</p>
                      </div>
                    </div>
                    <p className="text-sm italic">
                      "The AI Agent Foundations program gave me the skills and confidence to transition into an AI role.
                      Within a month of completing the program, I landed my dream job!"
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start mb-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3 flex-shrink-0">
                        <Image
                          src="/placeholder.svg?height=48&width=48"
                          alt="Student 2"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold">Sarah Johnson</h4>
                        <p className="text-xs text-muted-foreground">Lead AI Developer at Startup Inc</p>
                      </div>
                    </div>
                    <p className="text-sm italic">
                      "The Advanced Agent Development program was exactly what I needed to level up my skills. The
                      mentorship and hands-on projects were invaluable for my career growth."
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <SecondaryCTA href="/success-stories">Read More Success Stories</SecondaryCTA>
                </div>
              </div>
            </div>

            <div id="contact">
              <SectionHeading
                title="Request Program Information"
                subtitle="Get detailed information about our comprehensive programs"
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
                    <label htmlFor="phone" className="block text-sm font-medium mb-1">
                      Phone (optional)
                    </label>
                    <input
                      id="phone"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink"
                      placeholder="(123) 456-7890"
                    />
                  </div>

                  <div>
                    <label htmlFor="program" className="block text-sm font-medium mb-1">
                      Program of Interest
                    </label>
                    <select
                      id="program"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink"
                    >
                      <option value="">Select a program</option>
                      <option value="foundations">AI Agent Foundations</option>
                      <option value="advanced">Advanced Agent Development</option>
                      <option value="architecture">AI Agent Architecture</option>
                      <option value="career">AI Agent Career Accelerator</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      Questions or Comments
                    </label>
                    <textarea
                      id="message"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-miami-pink min-h-[100px]"
                      placeholder="Let us know if you have any specific questions about our programs..."
                    ></textarea>
                  </div>

                  <PrimaryCTA fullWidth>Request Information</PrimaryCTA>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting this form, you agree to our privacy policy and consent to be contacted about our
                    programs.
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
            <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Career?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our comprehensive programs provide the skills, mentorship, and support you need to succeed in the rapidly
              growing field of AI agent development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrimaryCTA href="#programs" size="lg">
                Browse Programs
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

