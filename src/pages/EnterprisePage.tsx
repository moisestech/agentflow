"use client"

import { Hero } from "@/src/components/content/Hero"
import { Section } from "@/src/components/layout/Section"
import { Container } from "@/src/components/layout/Container"
import { PrimaryCTA } from "@/src/components/ctas/PrimaryCTA"
import { SecondaryCTA } from "@/src/components/ctas/SecondaryCTA"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card } from "@/src/components/content/Card"
import { Grid } from "@/src/components/ui/grid"
import Image from "next/image"
import { Building2, Users, Briefcase, BarChart3, Shield, Cpu, Clock, Award } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { IMAGES } from "@/src/constants/images"

export default function EnterprisePage() {
  return (
    <>
      <Hero
        title="Enterprise AI Training Solutions"
        subtitle="Custom AI agent training programs for your organization's specific needs"
        badge="Enterprise Solutions"
        primaryCTA={{ text: "Schedule Consultation", href: "#contact" }}
        secondaryCTA={{ text: "View Programs", href: "#programs" }}
      />

      <Section className="py-28">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-20">
            <Badge className="mb-4 px-3 py-1 text-base bg-miami-pink text-white">For Organizations</Badge>
            <h2 className="text-4xl font-bold mb-6">Transform Your Organization with AI Agents</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              AgentFlow Academy offers customized training programs to help your team master AI agent development and
              implement solutions that drive business value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 flex flex-col">
              <div className="h-48 bg-gray-100 relative">
                <Image src="/placeholder.svg?height=300&width=500" alt="Team Training" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-bold">Team Training</h3>
                  </div>
                </div>
              </div>
              <div className="p-6 flex-grow">
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                    <Users className="h-5 w-5 text-miami-pink" />
                  </div>
                  <h3 className="font-bold text-lg">Upskill Your Team</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Comprehensive training programs tailored to your team's current skills and your organization's goals.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-pink/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-pink text-xs">✓</span>
                    </div>
                    <span>Customized curriculum</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-pink/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-pink text-xs">✓</span>
                    </div>
                    <span>Hands-on workshops</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-pink/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-pink text-xs">✓</span>
                    </div>
                    <span>Progress tracking</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 pt-0">
                <SecondaryCTA href="/enterprise/team-training" fullWidth>
                  Learn More
                </SecondaryCTA>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 flex flex-col">
              <div className="h-48 bg-gray-100 relative">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Custom Projects"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-bold">Custom Projects</h3>
                  </div>
                </div>
              </div>
              <div className="p-6 flex-grow">
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-miami-teal/10 rounded-lg mr-3">
                    <Briefcase className="h-5 w-5 text-miami-teal" />
                  </div>
                  <h3 className="font-bold text-lg">Solve Real Problems</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Work on real business challenges with guided support from our expert instructors and mentors.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-teal/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-teal text-xs">✓</span>
                    </div>
                    <span>Business-focused projects</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-teal/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-teal text-xs">✓</span>
                    </div>
                    <span>Expert guidance</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-teal/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-teal text-xs">✓</span>
                    </div>
                    <span>Production-ready solutions</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 pt-0">
                <SecondaryCTA href="/enterprise/custom-projects" fullWidth>
                  Learn More
                </SecondaryCTA>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 flex flex-col">
              <div className="h-48 bg-gray-100 relative">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="AI Strategy Consulting"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-bold">AI Strategy</h3>
                  </div>
                </div>
              </div>
              <div className="p-6 flex-grow">
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                    <BarChart3 className="h-5 w-5 text-miami-pink" />
                  </div>
                  <h3 className="font-bold text-lg">Strategic Guidance</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Develop a comprehensive AI agent strategy aligned with your business objectives and industry
                  challenges.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-pink/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-pink text-xs">✓</span>
                    </div>
                    <span>Opportunity assessment</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-pink/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-pink text-xs">✓</span>
                    </div>
                    <span>Roadmap development</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-miami-pink/10 flex items-center justify-center mr-2 mt-0.5">
                      <span className="text-miami-pink text-xs">✓</span>
                    </div>
                    <span>ROI analysis</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 pt-0">
                <SecondaryCTA href="/enterprise/ai-strategy" fullWidth>
                  Learn More
                </SecondaryCTA>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="gradient" className="py-28">
        <Container>
          <Grid cols={2} gap="lg">
            <div>
              <SectionHeading
                title="Why Choose AgentFlow Academy for Enterprise Training"
                subtitle="Trusted by leading organizations across industries"
                centered={false}
              />

              <div className="space-y-8 mt-10">
                <div className="flex items-start">
                  <div className="p-3 bg-white rounded-lg shadow-md mr-5 flex-shrink-0">
                    <Shield className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Industry Expertise</h3>
                    <p className="text-muted-foreground">
                      Our instructors have built AI agent systems for Fortune 500 companies across finance, healthcare,
                      manufacturing, and more.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 bg-white rounded-lg shadow-md mr-5 flex-shrink-0">
                    <Cpu className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Practical Approach</h3>
                    <p className="text-muted-foreground">
                      We focus on solving real business problems with AI agents, not just theoretical concepts. Your
                      team will build production-ready solutions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 bg-white rounded-lg shadow-md mr-5 flex-shrink-0">
                    <Clock className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Flexible Delivery</h3>
                    <p className="text-muted-foreground">
                      Choose from on-site workshops, virtual training, or hybrid approaches to fit your team's schedule
                      and preferences.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 bg-white rounded-lg shadow-md mr-5 flex-shrink-0">
                    <Award className="h-6 w-6 text-miami-pink" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Proven Results</h3>
                    <p className="text-muted-foreground">
                      Our enterprise clients have achieved an average ROI of 300% on their AI agent initiatives after
                      training with us.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -z-10 -top-10 -left-10 w-64 h-64 bg-miami-pink/10 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-miami-teal/10 rounded-full blur-3xl"></div>

              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 p-8">
                <div className="text-center mb-8">
                  <Building2 className="h-12 w-12 text-miami-pink mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Our Enterprise Clients</h3>
                  <p className="text-muted-foreground">Trusted by leading organizations across industries</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-8">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300"
                    >
                      <Image
                        src={`/placeholder.svg?height=60&width=120&text=Client${i}`}
                        alt={`Client ${i}`}
                        width={120}
                        height={60}
                        className="max-h-12 w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <Badge className="mb-4 bg-miami-teal text-white">Success Stories</Badge>
                  <div className="italic text-muted-foreground mb-6">
                    "AgentFlow Academy's enterprise training program helped our team develop AI agents that reduced
                    customer service costs by 40% while improving satisfaction scores."
                  </div>
                  <div className="font-medium">— Sarah Johnson, CTO at Enterprise Corp</div>
                </div>
              </div>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section id="programs" className="py-28">
        <Container>
          <SectionHeading
            title="Enterprise Training Programs"
            subtitle="Customized solutions for your organization's specific needs"
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            <Card>
              <div className="p-8">
                <Badge className="mb-4 bg-miami-pink text-white">Most Popular</Badge>
                <h3 className="text-2xl font-bold mb-4">Enterprise Team Training</h3>
                <p className="text-muted-foreground mb-6">
                  A comprehensive training program for teams of 5-20 developers looking to master AI agent development.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                      <span className="text-miami-pink font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Customized Curriculum</h4>
                      <p className="text-sm text-muted-foreground">
                        Tailored to your team's current skills and your organization's goals
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                      <span className="text-miami-pink font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Hands-on Workshops</h4>
                      <p className="text-sm text-muted-foreground">
                        Interactive sessions focused on practical skills and real-world applications
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                      <span className="text-miami-pink font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Progress Tracking</h4>
                      <p className="text-sm text-muted-foreground">
                        Detailed reports on team progress and skill development
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                      <span className="text-miami-pink font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Ongoing Support</h4>
                      <p className="text-sm text-muted-foreground">6 months of post-training support and mentorship</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-8">
                  <div>
                    <span className="text-3xl font-bold">Custom Pricing</span>
                    <span className="text-muted-foreground ml-2">per team</span>
                  </div>
                  <Badge variant="outline">5-20 Developers</Badge>
                </div>

                <PrimaryCTA href="#contact" fullWidth>
                  Request Information
                </PrimaryCTA>
              </div>
            </Card>

            <Card>
              <div className="p-8">
                <Badge className="mb-4 bg-miami-teal text-white">Executive Program</Badge>
                <h3 className="text-2xl font-bold mb-4">AI Leadership Workshop</h3>
                <p className="text-muted-foreground mb-6">
                  A strategic program for executives and leaders to understand AI agent capabilities and business
                  impact.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-teal/10 flex items-center justify-center mr-3 mt-1">
                      <span className="text-miami-teal font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Strategic Overview</h4>
                      <p className="text-sm text-muted-foreground">
                        Understanding AI agent capabilities and business applications
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-teal/10 flex items-center justify-center mr-3 mt-1">
                      <span className="text-miami-teal font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Industry Case Studies</h4>
                      <p className="text-sm text-muted-foreground">
                        Real-world examples of successful AI agent implementations
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-teal/10 flex items-center justify-center mr-3 mt-1">
                      <span className="text-miami-teal font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium">ROI Analysis</h4>
                      <p className="text-sm text-muted-foreground">
                        Frameworks for evaluating AI agent investments and returns
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-teal/10 flex items-center justify-center mr-3 mt-1">
                      <span className="text-miami-teal font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Implementation Roadmap</h4>
                      <p className="text-sm text-muted-foreground">
                        Strategic planning for AI agent adoption in your organization
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-8">
                  <div>
                    <span className="text-3xl font-bold">Custom Pricing</span>
                    <span className="text-muted-foreground ml-2">per workshop</span>
                  </div>
                  <Badge variant="outline">Executive Team</Badge>
                </div>

                <PrimaryCTA href="#contact" fullWidth>
                  Request Information
                </PrimaryCTA>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      <Section id="contact" background="accent" className="py-28">
        <Container>
          <Grid cols={2} gap="lg">
            <div>
              <SectionHeading
                title="Get in Touch"
                subtitle="Schedule a consultation to discuss your organization's needs"
                centered={false}
              />

              <p className="text-lg mb-8 leading-relaxed">
                Our enterprise team will work with you to understand your organization's specific needs and goals, and
                design a customized training program that delivers results.
              </p>

              <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <div className="flex items-center mb-4">
                  <Building2 className="h-6 w-6 text-miami-pink mr-3" />
                  <h3 className="font-bold text-lg">Enterprise Solutions Team</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Our dedicated enterprise team has experience working with organizations across industries to implement
                  successful AI agent training programs.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <div className="w-6 flex-shrink-0">
                      <span className="text-miami-pink">✉</span>
                    </div>
                    <span>enterprise@agentflow.academy</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 flex-shrink-0">
                      <span className="text-miami-pink">☎</span>
                    </div>
                    <span>(555) 123-4567</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="font-bold text-lg mb-4">What to Expect</h3>
                <ol className="space-y-3">
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <span className="text-miami-pink font-bold">1</span>
                    </div>
                    <span>Initial consultation to understand your needs</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <span className="text-miami-pink font-bold">2</span>
                    </div>
                    <span>Customized proposal and program design</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <span className="text-miami-pink font-bold">3</span>
                    </div>
                    <span>Program implementation and delivery</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <span className="text-miami-pink font-bold">4</span>
                    </div>
                    <span>Ongoing support and program optimization</span>
                  </li>
                </ol>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold mb-6 text-center">Request Information</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-1">
                      First Name
                    </label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-1">
                      Last Name
                    </label>
                    <Input id="lastName" placeholder="Smith" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Work Email
                  </label>
                  <Input id="email" type="email" placeholder="john.smith@company.com" />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-1">
                    Company
                  </label>
                  <Input id="company" placeholder="Acme Corporation" />
                </div>

                <div>
                  <label htmlFor="jobTitle" className="block text-sm font-medium mb-1">
                    Job Title
                  </label>
                  <Input id="jobTitle" placeholder="CTO" />
                </div>

                <div>
                  <label htmlFor="teamSize" className="block text-sm font-medium mb-1">
                    Team Size
                  </label>
                  <Input id="teamSize" placeholder="e.g., 10-20 developers" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">
                    How can we help?
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your organization's needs and goals..."
                    className="min-h-[100px]"
                  />
                </div>

                <PrimaryCTA fullWidth>Submit Request</PrimaryCTA>

                <p className="text-xs text-center text-muted-foreground">
                  By submitting this form, you agree to our{" "}
                  <a href="/privacy" className="underline">
                    Privacy Policy
                  </a>{" "}
                  and consent to be contacted by our enterprise team.
                </p>
              </form>
            </div>
          </Grid>
        </Container>
      </Section>
    </>
  )
}

