"use client"
import { Section } from "@/src/components/layout/Section"
import { Container } from "@/src/components/layout/Container"
import { FrameworkCards } from "@/components/framework-cards"
import { LeadCapture } from "@/components/lead-capture"
import { CourseFormats } from "@/components/course-formats"
import { Testimonials } from "@/components/testimonials"
import { Community } from "@/components/community"
import { FreeResources } from "@/components/free-resources"
import { FAQ } from "@/components/faq"
import { Newsletter } from "@/components/newsletter"
import { SegmentedHero } from "@/components/segmented-hero"
import { LearningProcess } from "@/components/learning-process"
import { ChatbotBuilder } from "@/components/chatbot-builder"
import { MCPProtocol } from "@/components/mcp-protocol"
import { MCPWorkshops } from "@/components/mcp-workshops"
import { IntensiveBootcamps } from "@/components/intensive-bootcamps"
import { ComprehensivePrograms } from "@/components/comprehensive-programs"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

export default function HomePage() {
  return (
    <>
      <div className="relative">
        <div className="absolute top-4 left-4 z-10">
          <Image 
            src={IMAGES.logo} 
            alt="AgentFlow Logo" 
            width={120} 
            height={40}
            className="rounded-md"
          />
        </div>
        <SegmentedHero />
      </div>

      <Section background="light">
        <LeadCapture />
      </Section>

      <Section>
        <Container>
          <CourseFormats />
        </Container>
      </Section>

      <IntensiveBootcamps />

      <ComprehensivePrograms />

      <Section background="gradient">
        <Container>
          <FrameworkCards />
        </Container>
      </Section>

      <MCPProtocol />

      <Section background="light">
        <Container>
          <MCPWorkshops />
        </Container>
      </Section>

      <LearningProcess />

      <ChatbotBuilder />

      <Section>
        <Testimonials />
      </Section>

      <Section background="accent">
        <Community />
      </Section>

      <Section>
        <Container>
          <FreeResources />
        </Container>
      </Section>

      <Section background="light">
        <Container>
          <FAQ />
        </Container>
      </Section>

      <Section>
        <Container>
          <Newsletter />
        </Container>
      </Section>

      <Section className="py-16">
        <Container>
          <div className="flex flex-col items-center justify-center">
            <Image 
              src={IMAGES.logo} 
              alt="AgentFlow Logo" 
              width={180} 
              height={60}
              className="rounded-md mb-6"
            />
            <p className="text-muted-foreground text-center">
              © {new Date().getFullYear()} AgentFlow Academy. All rights reserved.
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}

