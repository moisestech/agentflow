"use client"

import { Hero } from "@/src/components/content/Hero"
import { Section } from "@/src/components/layout/Section"
import { Container } from "@/src/components/layout/Container"
import { SyllabusOverview } from "@/src/components/content/SyllabusOverview"
import { VideoPreview } from "@/src/components/content/VideoPreview"
import { Testimonial } from "@/src/components/content/Testimonial"
import { DownloadBrochure } from "@/src/components/resources/DownloadBrochure"
import { WebinarSignup } from "@/src/components/resources/WebinarSignup"
import { PrimaryCTA } from "@/src/components/ctas/PrimaryCTA"
import { SecondaryCTA } from "@/src/components/ctas/SecondaryCTA"
import { SectionHeading } from "@/components/ui/section-heading"
import { Grid } from "@/src/components/ui/grid"
import { IMAGES } from "@/src/constants/images"

export default function BeginnerPage() {
  // Sample syllabus data
  const syllabusModules = [
    {
      title: "Introduction to AI Agents",
      description: "Learn the fundamentals of AI agents and how they differ from traditional AI applications",
      duration: "Week 1-2",
      level: "Beginner",
      topics: [
        "What are AI Agents?",
        "Agents vs Chatbots",
        "Key Components of an Agent",
        "Introduction to LangChain",
        "Setting Up Your Development Environment",
        "Your First Agent Project",
      ],
    },
    {
      title: "Building Blocks of LangChain",
      description: "Master the core components that make up the LangChain framework",
      duration: "Week 3-4",
      level: "Beginner",
      topics: [
        "Prompt Templates",
        "LLM Chains",
        "Memory Systems",
        "Tools and Tool Integration",
        "Simple Agents",
        "Debugging Techniques",
      ],
    },
    {
      title: "Your First Complete Agent",
      description: "Build and deploy your first end-to-end AI agent application",
      duration: "Week 5-6",
      level: "Beginner-Intermediate",
      topics: [
        "Designing Agent Workflows",
        "Implementing Memory",
        "Adding Tools",
        "Testing and Evaluation",
        "Deployment Basics",
        "Project: Personal Research Assistant",
      ],
    },
  ]

  // Sample testimonials
  const testimonials = [
    {
      name: "Michael Chen",
      role: "Software Engineer",
      image: "/placeholder.svg?height=80&width=80",
      course: "AI Agent Foundations",
      quote:
        "As someone new to AI, this course provided the perfect introduction. The hands-on projects helped me understand the concepts quickly, and I was able to build my first agent within weeks.",
      rating: 5,
    },
    {
      name: "Jessica Williams",
      role: "Product Manager",
      image: "/placeholder.svg?height=80&width=80",
      course: "AI Agent Foundations",
      quote:
        "Even with minimal coding experience, I found this course approachable and practical. The instructors break down complex concepts into manageable pieces, and the community support is fantastic.",
      rating: 5,
    },
  ]

  return (
    <>
      <Hero
        title="AI Agent Foundations"
        subtitle="Master the basics of AI agent development with guided, hands-on projects"
        badge="Beginner-Friendly Program"
        primaryCTA={{ text: "Enroll Now", href: "/enroll/beginner" }}
        secondaryCTA={{ text: "View Syllabus", href: "#syllabus" }}
      />

      <Section>
        <Container>
          <Grid cols={2}>
            <div>
              <SectionHeading
                title="Perfect for Beginners"
                subtitle="Start your AI agent journey with confidence"
                centered={false}
              />

              <p className="text-lg mb-6">
                Our AI Agent Foundations program is designed for developers who are new to AI or LLMs. You'll learn the
                fundamentals of agent development through hands-on projects and step-by-step guidance.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                    <span className="text-miami-pink font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-medium">Learn the Fundamentals</h3>
                    <p className="text-muted-foreground">
                      Understand what makes AI agents different from traditional applications
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                    <span className="text-miami-pink font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-medium">Build Your First Agent</h3>
                    <p className="text-muted-foreground">
                      Create a functional AI agent using LangChain and modern best practices
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                    <span className="text-miami-pink font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-medium">Deploy to Production</h3>
                    <p className="text-muted-foreground">
                      Learn how to take your agent from development to a live environment
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <PrimaryCTA href="/enroll/beginner">Start Learning Today</PrimaryCTA>
                <SecondaryCTA href="#syllabus">View Full Curriculum</SecondaryCTA>
              </div>
            </div>

            <VideoPreview
              title="Introduction to AI Agent Foundations"
              description="Watch this preview of our beginner-friendly program"
              thumbnailUrl="/placeholder.svg?height=360&width=640"
              videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
            />
          </Grid>
        </Container>
      </Section>

      <Section id="syllabus" background="light">
        <Container>
          <SectionHeading
            title="Program Curriculum"
            subtitle="A comprehensive 6-week journey from fundamentals to your first production-ready agent"
          />

          <SyllabusOverview modules={syllabusModules} />

          <div className="mt-8 text-center">
            <PrimaryCTA href="/enroll/beginner">Enroll Now</PrimaryCTA>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            title="What Our Students Say"
            subtitle="Join thousands who have successfully completed our beginner program"
          />

          <Grid cols={2}>
            {testimonials.map((testimonial, index) => (
              <Testimonial key={index} {...testimonial} />
            ))}
          </Grid>
        </Container>
      </Section>

      <Section background="accent">
        <Container>
          <Grid cols={2}>
            <DownloadBrochure
              title="AI Agent Foundations Brochure"
              description="Download our comprehensive program guide with full curriculum details, pricing, and FAQs."
              fileUrl="#"
              fileName="AI-Agent-Foundations-Brochure.pdf"
            />

            <WebinarSignup
              title="Introduction to AI Agents"
              date="June 15, 2025"
              time="1:00 PM EST"
              duration="45 minutes"
              speaker="Tad Duval"
              level="Beginner"
              description="Join this free webinar to learn the basics of AI agents and get a preview of our beginner program."
            />
          </Grid>
        </Container>
      </Section>
    </>
  )
}

