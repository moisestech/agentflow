"use client"

import { Hero } from "@/src/components/content/Hero"
import { Section } from "@/src/components/layout/Section"
import { Container } from "@/src/components/layout/Container"
import { SectionHeading } from "@/components/ui/section-heading"
import { Grid } from "@/src/components/ui/grid"
import Image from "next/image"
import { Award, BookOpen, Users, Heart } from "lucide-react"
import { IMAGES } from "@/src/constants/images"
import { PrimaryCTA } from "@/src/components/ctas/PrimaryCTA"
import { SecondaryCTA } from "@/src/components/ctas/SecondaryCTA"

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About AgentFlow Academy"
        subtitle="Our mission is to empower developers to build the next generation of AI agents"
        badge="Our Story"
        primaryCTA={{ text: "Meet Our Team", href: "#team" }}
        secondaryCTA={{ text: "Contact Us", href: "#contact" }}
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
      
      <Section background="light">
        <Container>
          <Grid cols={2} gap="lg">
            <div>
              <SectionHeading 
                title="Our Mission" 
                subtitle="Empowering developers to build the future of AI"
                centered={false}
              />
              
              <p className="text-lg mb-8 leading-relaxed">
                AgentFlow Academy was founded in 2024 with a clear mission: to provide world-class education and 
                resources for developers building autonomous AI agents. We believe that AI agents represent the 
                next frontier in software development, and we're committed to helping developers master the tools 
                and techniques needed to build sophisticated, reliable, and ethical AI systems.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="p-3 bg-miami-pink/10 rounded-lg mr-4 flex-shrink-0">
                    <BookOpen className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Comprehensive Education</h3>
                    <p className="text-muted-foreground">
                      We provide structured learning paths for developers at all skill levels, from beginners to advanced practitioners.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="p-3 bg-miami-pink/10 rounded-lg mr-4 flex-shrink-0">
                    <Users className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Vibrant Community</h3>
                    <p className="text-muted-foreground">
                      We foster a supportive community where developers can learn from each other and collaborate on projects.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="p-3 bg-miami-pink/10 rounded-lg mr-4 flex-shrink-0">
                    <Award className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Industry Leadership</h3>
                    <p className="text-muted-foreground">
                      We work with leading AI companies to ensure our curriculum reflects the latest best practices and techniques.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -z-10 -top-10 -left-10 w-64 h-64 bg-miami-pink/10 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-miami-teal/10 rounded-full blur-3xl"></div>
              
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <Image 
                  src={IMAGES.learningProcess} 
                  alt="About AgentFlow Academy" 
                  width={800} 
                  height={600}
                  className="w-full h-auto"
                />
              </div>
              
              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-xl overflow-hidden shadow-xl border-4 border-white">
                <Image 
                  src={IMAGES.mascot} 
                  alt="Our Team" 
                  width={200} 
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Grid>
        </Container>
      </Section>
      
      <Section background="gradient">
        <Container>
          <SectionHeading 
            title="Our Values" 
            subtitle="The principles that guide everything we do"
          />
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-4">Passion for Learning</h3>
              <p className="text-muted-foreground">
                We believe in the power of continuous learning and are passionate about helping others grow their skills.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-miami-teal" />
              </div>
              <h3 className="text-xl font-bold mb-4">Community First</h3>
              <p className="text-muted-foreground">
                We prioritize building a supportive, inclusive community where everyone can thrive and contribute.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-4">Excellence in Education</h3>
              <p className="text-muted-foreground">
                We are committed to providing the highest quality education and resources for AI agent development.
              </p>
            </div>
          </div>
        </Container>
      </Section>
      
      <Section id="team" background="light">
        <Container>
          <SectionHeading 
            title="Meet Our Team" 
            subtitle="The experts behind AgentFlow Academy"
          />
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
                <div className="h-64 relative">
                  <Image 
                    src={i === 1 ? IMAGES.buildAgent1 : i === 2 ? IMAGES.langGraph1 : i === 3 ? IMAGES.learningSteps : IMAGES.agentActions1} 
                    alt={`Team Member ${i}`} 
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">Team Member {i}</h3>
                  <p className="text-miami-pink mb-4">Co-Founder & {i === 1 ? 'CEO' : i === 2 ? 'CTO' : i === 3 ? 'Head of Education' : 'Head of Community'}</p>
                  <p className="text-muted-foreground mb-4">
                    {i === 1 
                      ? 'Former AI Research Lead at Tech Giant with 15+ years of experience in machine learning and AI systems.' 
                      : i === 2 
                      ? 'AI Engineer with expertise in LangChain, LangGraph, and enterprise AI agent architecture.' 
                      : i === 3 
                      ? 'PhD in Computer Science with a focus on AI education and curriculum development.' 
                      : 'Community builder with a passion for connecting developers and fostering collaboration.'}
                  </p>
                  <div className="flex justify-center space-x-4">
                    <a href="#" className="text-muted-foreground hover:text-miami-pink transition-colors">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                      </svg>
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-miami-pink transition-colors">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-miami-pink transition-colors">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152.315.383.706.855 1.26.5.575 1.127 1.49 3.186 1.49 2.06 0 2.687-.925 3.186-1.49.472-.554.703-.945.855-1.26a8.46 8.46 0 01-5.239 1.8zm4.39-5.677A29.258 29.258 0 0012 14.01c-1.89 0-3.629.95-4.39 2.86-.145.33-.314.767-.495 1.206.714.093 1.587.117 2.885.117 1.334 0 2.403-.023 3.206-.117a7.834 7.834 0 01-.43-1.48z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section background="accent" className="py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Join Our Academy?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Take the first step towards mastering AI agent development with AgentFlow Academy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrimaryCTA href="/courses" size="lg">
                Explore Courses
              </PrimaryCTA>
              <SecondaryCTA href="/contact" size="lg">
                Contact Us
              </SecondaryCTA>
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

