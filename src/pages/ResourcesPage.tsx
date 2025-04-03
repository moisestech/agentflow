"use client"

import { Hero } from "@/src/components/content/Hero"
import { Section } from "@/src/components/layout/Section"
import { Container } from "@/src/components/layout/Container"
import { SectionHeading } from "@/components/ui/section-heading"
import { Grid } from "@/src/components/ui/grid"
import { Card } from "@/src/components/content/Card"
import { DownloadBrochure } from "@/src/components/resources/DownloadBrochure"
import { VideoPreview } from "@/src/components/content/VideoPreview"
import { PrimaryCTA } from "@/src/components/ctas/PrimaryCTA"
import { SecondaryCTA } from "@/src/components/ctas/SecondaryCTA"
import { NewsletterSignup } from "@/src/components/resources/NewsletterSignup"
import Image from "next/image"
import { FileText, Video, BookOpen, Code, Download, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IMAGES } from "@/src/constants/images"

export default function ResourcesPage() {
  const resourceCategories = [
    {
      id: "guides",
      label: "Guides & PDFs",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      id: "videos",
      label: "Video Tutorials",
      icon: <Video className="h-4 w-4" />,
    },
    {
      id: "code",
      label: "Code Samples",
      icon: <Code className="h-4 w-4" />,
    },
    {
      id: "webinars",
      label: "Webinars",
      icon: <Calendar className="h-4 w-4" />,
    },
  ]

  return (
    <>
      <Hero
        title="Free Learning Resources"
        subtitle="Explore our collection of guides, tutorials, and code samples to accelerate your AI agent journey"
        badge="Free Resources"
        primaryCTA={{ text: "Browse Resources", href: "#resources" }}
        secondaryCTA={{ text: "Join Newsletter", href: "#newsletter" }}
      >
        <div className="absolute top-4 left-4 z-10">
          <Image 
            src={IMAGES.logo} 
            alt="AgentFlow Logo" 
            width={120} 
            height={40}
            className="rounded-md"
          />
        </div>
      </Hero>

      <Section className="py-28">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <Badge className="mb-4 px-3 py-1 text-base bg-miami-pink text-white">Start Learning Today</Badge>
            <h2 className="text-4xl font-bold mb-6">Everything You Need to Get Started with AI Agents</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Whether you're just beginning your AI journey or looking to level up your skills, our free resources will
              help you master the fundamentals of AI agent development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-2">Guides & PDFs</h3>
              <p className="text-muted-foreground mb-4">
                Comprehensive guides and cheat sheets to help you master AI agent concepts
              </p>
              <Badge variant="outline" className="mx-auto">
                15+ Resources
              </Badge>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="h-8 w-8 text-miami-teal" />
              </div>
              <h3 className="text-xl font-bold mb-2">Video Tutorials</h3>
              <p className="text-muted-foreground mb-4">
                Step-by-step video tutorials to guide you through building your first AI agents
              </p>
              <Badge variant="outline" className="mx-auto">
                20+ Videos
              </Badge>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-2">Code Samples</h3>
              <p className="text-muted-foreground mb-4">
                Ready-to-use code samples and templates to jumpstart your AI agent projects
              </p>
              <Badge variant="outline" className="mx-auto">
                30+ Samples
              </Badge>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-miami-teal" />
              </div>
              <h3 className="text-xl font-bold mb-2">Webinars</h3>
              <p className="text-muted-foreground mb-4">
                Live and recorded webinars featuring expert insights and demonstrations
              </p>
              <Badge variant="outline" className="mx-auto">
                Monthly Events
              </Badge>
            </div>
          </div>

          <div className="text-center">
            <PrimaryCTA href="#resources" size="lg">
              Browse All Resources
            </PrimaryCTA>
          </div>
        </Container>
      </Section>

      <Section id="featured" background="gradient" className="py-28">
        <Container>
          <SectionHeading
            title="Featured Resources"
            subtitle="Our most popular guides and tutorials to get you started"
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
              <div className="h-48 bg-gray-100 relative">
                <Image
                  src={IMAGES.aiIcon}
                  alt="AI Agent Quickstart Guide"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-miami-pink text-white">Most Popular</Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <FileText className="h-4 w-4 text-miami-pink mr-2" />
                  <span className="text-sm text-muted-foreground">Guide</span>
                </div>
                <h3 className="text-xl font-bold mb-2">AI Agent Quickstart Guide</h3>
                <p className="text-muted-foreground mb-4">
                  A comprehensive guide to building your first AI agent with LangChain in under 30 minutes.
                </p>
                <div className="flex justify-between items-center">
                  <Badge variant="outline">Beginner</Badge>
                  <SecondaryCTA href="/resources/ai-agent-quickstart">Download PDF</SecondaryCTA>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
              <div className="h-48 bg-gray-100 relative">
                <Image
                  src={IMAGES.langGraph2}
                  alt="LangGraph Tutorial"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <Video className="h-4 w-4 text-miami-teal mr-2" />
                  <span className="text-sm text-muted-foreground">Video Tutorial</span>
                </div>
                <h3 className="text-xl font-bold mb-2">LangGraph Fundamentals</h3>
                <p className="text-muted-foreground mb-4">
                  Learn how to create complex agent workflows using LangGraph's powerful graph-based architecture.
                </p>
                <div className="flex justify-between items-center">
                  <Badge variant="outline">Intermediate</Badge>
                  <SecondaryCTA href="/resources/langgraph-fundamentals">Watch Video</SecondaryCTA>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
              <div className="h-48 bg-gray-100 relative">
                <Image
                  src={IMAGES.buildingBlocks}
                  alt="Agent Templates"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <Code className="h-4 w-4 text-miami-pink mr-2" />
                  <span className="text-sm text-muted-foreground">Code Templates</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Agent Starter Templates</h3>
                <p className="text-muted-foreground mb-4">
                  A collection of ready-to-use templates for common AI agent use cases and patterns.
                </p>
                <div className="flex justify-between items-center">
                  <Badge variant="outline">All Levels</Badge>
                  <SecondaryCTA href="/resources/agent-templates">View Templates</SecondaryCTA>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="resources" className="py-28">
        <Container>
          <SectionHeading title="Browse All Resources" subtitle="Filter by category to find exactly what you need" />

          <div className="mt-16">
            <Tabs defaultValue="guides" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
                {resourceCategories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                    {category.icon}
                    <span>{category.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="guides" className="mt-0">
                <Grid cols={3} gap="lg">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <DownloadBrochure
                      key={i}
                      title={`AI Agent Guide ${i}`}
                      description={`Essential guide to mastering AI agent development concepts and techniques.`}
                      fileUrl="#"
                      fileName={`ai-agent-guide-${i}.pdf`}
                      icon={<FileText className="h-5 w-5 text-miami-pink" />}
                    />
                  ))}
                </Grid>
              </TabsContent>

              <TabsContent value="videos" className="mt-0">
                <Grid cols={2} gap="lg">
                  {[1, 2, 3, 4].map((i) => (
                    <VideoPreview
                      key={i}
                      title={`Video Tutorial ${i}`}
                      description={`Learn how to build and deploy AI agents with this step-by-step tutorial.`}
                      thumbnailUrl="/placeholder.svg?height=360&width=640"
                      videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    />
                  ))}
                </Grid>
              </TabsContent>

              <TabsContent value="code" className="mt-0">
                <Grid cols={3} gap="lg">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Card key={i}>
                      <div className="p-6">
                        <div className="flex items-center mb-4">
                          <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                            <Code className="h-5 w-5 text-miami-pink" />
                          </div>
                          <h3 className="font-bold">Code Sample {i}</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">
                          Ready-to-use code sample for implementing common AI agent patterns and techniques.
                        </p>
                        <div className="flex justify-between items-center">
                          <Badge variant="outline">Python</Badge>
                          <SecondaryCTA href={`/resources/code-sample-${i}`}>View Code</SecondaryCTA>
                        </div>
                      </div>
                    </Card>
                  ))}
                </Grid>
              </TabsContent>

              <TabsContent value="webinars" className="mt-0">
                <Grid cols={2} gap="lg">
                  {[1, 2, 3, 4].map((i) => (
                    <Card key={i}>
                      <div className="p-6">
                        <div className="flex items-center mb-4">
                          <div className="p-2 bg-miami-teal/10 rounded-lg mr-3">
                            <Calendar className="h-5 w-5 text-miami-teal" />
                          </div>
                          <div>
                            <h3 className="font-bold">Webinar {i}</h3>
                            <p className="text-sm text-muted-foreground">June {10 + i}, 2025</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground mb-4">
                          Join our experts for an in-depth discussion and demonstration of advanced AI agent techniques.
                        </p>
                        <div className="flex justify-between items-center">
                          <Badge variant="outline">60 minutes</Badge>
                          <SecondaryCTA href={`/resources/webinar-${i}`}>Register Now</SecondaryCTA>
                        </div>
                      </div>
                    </Card>
                  ))}
                </Grid>
              </TabsContent>
            </Tabs>
          </div>
        </Container>
      </Section>

      <Section id="newsletter" background="accent" className="py-28">
        <Container>
          <NewsletterSignup />
        </Container>
      </Section>

      <Section className="py-28">
        <Container>
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-miami-pink/80 to-miami-teal/80 mix-blend-multiply"></div>
            <Image 
              src={IMAGES.learningProcess} 
              alt="Free learning resources" 
              width={1200} 
              height={600}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white p-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Learning AI Agents Today</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto">
                  Access our comprehensive library of free resources to master AI agent development at your own pace.
                </p>
                <PrimaryCTA href="#resources" size="lg" className="bg-white text-miami-pink hover:bg-gray-100">
                  Browse All Resources
                </PrimaryCTA>
              </div>
            </div>
          </div>
          
          <div className="mt-16 flex justify-center">
            <Image 
              src={IMAGES.logo} 
              alt="AgentFlow Logo" 
              width={150} 
              height={50}
              className="rounded-md"
            />
          </div>
        </Container>
      </Section>
    </>
  )
}

