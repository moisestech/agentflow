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
import { MessageSquare, Users, Video, Calendar, Award, Github, Twitter, Linkedin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IMAGES } from "@/src/constants/images"

export default function CommunityPage() {
  const communityTabs = [
    {
      id: "discord",
      label: "Discord Community",
      icon: <MessageSquare className="h-4 w-4" />,
    },
    {
      id: "events",
      label: "Events",
      icon: <Calendar className="h-4 w-4" />,
    },
    {
      id: "projects",
      label: "Community Projects",
      icon: <Github className="h-4 w-4" />,
    },
    {
      id: "experts",
      label: "Meet Our Experts",
      icon: <Award className="h-4 w-4" />,
    },
  ]

  return (
    <>
      <Hero
        title="Join Our Thriving Community"
        subtitle="Connect with fellow AI agent developers, share knowledge, and accelerate your learning"
        badge="Community"
        primaryCTA={{ text: "Join Discord", href: "https://discord.gg/agentflow" }}
        secondaryCTA={{ text: "Explore Events", href: "#events" }}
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
            <Badge className="mb-4 px-3 py-1 text-base bg-miami-pink text-white">5,000+ Members</Badge>
            <h2 className="text-4xl font-bold mb-6">Why Join Our Community?</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our community is the perfect place to accelerate your learning, share your projects, and connect with
              like-minded AI enthusiasts from around the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-2">Network with Experts</h3>
              <p className="text-muted-foreground">
                Connect with industry professionals and fellow learners who share your passion for AI agents
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-miami-teal" />
              </div>
              <h3 className="text-xl font-bold mb-2">Get Instant Help</h3>
              <p className="text-muted-foreground">
                Stuck on a problem? Get quick answers from our community of experts and peers
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-pink/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="h-8 w-8 text-miami-pink" />
              </div>
              <h3 className="text-xl font-bold mb-2">Exclusive Events</h3>
              <p className="text-muted-foreground">
                Access members-only webinars, AMAs with industry leaders, and virtual hackathons
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-16 h-16 bg-miami-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Github className="h-8 w-8 text-miami-teal" />
              </div>
              <h3 className="text-xl font-bold mb-2">Collaborative Projects</h3>
              <p className="text-muted-foreground">
                Contribute to open-source AI agent projects and build your portfolio
              </p>
            </div>
          </div>

          <div className="text-center">
            <PrimaryCTA href="https://discord.gg/agentflow" size="lg">
              Join Our Discord Community
            </PrimaryCTA>
          </div>
        </Container>
      </Section>

      <Section background="gradient" className="py-28">
        <Container>
          <Grid cols={2} gap="lg">
            <div>
              <SectionHeading
                title="A Vibrant Community of AI Enthusiasts"
                subtitle="Learn, share, and grow with fellow AI agent developers"
                centered={false}
              />

              <div className="space-y-6 mt-8 mb-10">
                <div className="flex items-start p-5 bg-white rounded-xl shadow-md">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-miami-pink" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Active Discord Channels</h3>
                    <p className="text-muted-foreground">
                      Dedicated channels for beginners, advanced topics, project sharing, job opportunities, and more
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-5 bg-white rounded-xl shadow-md">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-10 h-10 rounded-full bg-miami-teal/10 flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-miami-teal" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Regular Community Events</h3>
                    <p className="text-muted-foreground">
                      Weekly office hours, monthly webinars, quarterly hackathons, and annual conferences
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-5 bg-white rounded-xl shadow-md">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-10 h-10 rounded-full bg-miami-pink/10 flex items-center justify-center">
                      <Github className="h-5 w-5 text-miami-pink" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Open Source Collaboration</h3>
                    <p className="text-muted-foreground">
                      Contribute to community-driven projects and build your portfolio while learning from others
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <PrimaryCTA href="https://discord.gg/agentflow" size="lg">
                  Join 5,000+ Members Today
                </PrimaryCTA>
                <p className="text-sm text-muted-foreground mt-4">
                  Free to join • Active moderators • Code of conduct enforced
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -z-10 -top-10 -left-10 w-64 h-64 bg-miami-pink/10 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-miami-teal/10 rounded-full blur-3xl"></div>

              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 p-8">
                <div className="text-center mb-8">
                  <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                    <Image
                      src={IMAGES.learningAgents}
                      alt="Discord Community"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Discord Community</h3>
                  <p className="text-muted-foreground">The heart of our community - where all the action happens</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <MessageSquare className="h-5 w-5 text-miami-pink mr-3" />
                      <span>#general</span>
                    </div>
                    <Badge>Most Active</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <MessageSquare className="h-5 w-5 text-miami-pink mr-3" />
                      <span>#help-and-questions</span>
                    </div>
                    <Badge variant="outline">24/7 Support</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <MessageSquare className="h-5 w-5 text-miami-pink mr-3" />
                      <span>#project-showcase</span>
                    </div>
                    <Badge variant="outline">Share Your Work</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <MessageSquare className="h-5 w-5 text-miami-pink mr-3" />
                      <span>#job-opportunities</span>
                    </div>
                    <Badge variant="outline">Career Growth</Badge>
                  </div>
                </div>

                <div className="text-center">
                  <PrimaryCTA href="https://discord.gg/agentflow" fullWidth>
                    Join Discord Community
                  </PrimaryCTA>
                </div>
              </div>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section id="community-tabs" className="py-28">
        <Container>
          <SectionHeading
            title="Explore Our Community"
            subtitle="Discover all the ways to get involved and connect with fellow AI enthusiasts"
          />

          <div className="mt-16">
            <Tabs defaultValue="discord" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
                {communityTabs.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id} className="flex items-center gap-2">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="discord" className="mt-0">
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <h3 className="text-2xl font-bold mb-4">Discord Community</h3>
                      <p className="text-muted-foreground mb-6">
                        Our Discord server is the central hub for all community activities, discussions, and support.
                      </p>

                      <div className="space-y-4 mb-8">
                        <div className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                            <span className="text-miami-pink font-bold">✓</span>
                          </div>
                          <div>
                            <h4 className="font-medium">24/7 Support</h4>
                            <p className="text-sm text-muted-foreground">
                              Get help with your AI agent projects anytime from our global community
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                            <span className="text-miami-pink font-bold">✓</span>
                          </div>
                          <div>
                            <h4 className="font-medium">Dedicated Channels</h4>
                            <p className="text-sm text-muted-foreground">
                              Specialized channels for different topics, frameworks, and skill levels
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                            <span className="text-miami-pink font-bold">✓</span>
                          </div>
                          <div>
                            <h4 className="font-medium">Weekly Office Hours</h4>
                            <p className="text-sm text-muted-foreground">
                              Live Q&A sessions with our instructors and AI experts
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-miami-pink/10 flex items-center justify-center mr-3 mt-1">
                            <span className="text-miami-pink font-bold">✓</span>
                          </div>
                          <div>
                            <h4 className="font-medium">Community Challenges</h4>
                            <p className="text-sm text-muted-foreground">
                              Regular coding challenges to test and improve your skills
                            </p>
                          </div>
                        </div>
                      </div>

                      <PrimaryCTA href="https://discord.gg/agentflow">Join Discord Community</PrimaryCTA>
                    </div>

                    <div className="relative">
                      <Image
                        src={IMAGES.buildChatbots1}
                        alt="Discord Community"
                        width={600}
                        height={400}
                        className="rounded-xl shadow-md"
                      />

                      <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-md">
                        <div className="flex items-center">
                          <div className="mr-3">
                            <div className="text-2xl font-bold text-miami-pink">5,000+</div>
                            <div className="text-xs text-muted-foreground">Members</div>
                          </div>
                          <div className="h-8 border-r border-gray-200 mx-2"></div>
                          <div>
                            <div className="text-2xl font-bold text-miami-teal">50+</div>
                            <div className="text-xs text-muted-foreground">Countries</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="events" className="mt-0">
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                  <h3 className="text-2xl font-bold mb-6">Upcoming Community Events</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex items-start p-4 bg-gray-50 rounded-xl">
                        <div className="mr-4 bg-white p-3 rounded-lg shadow-sm text-center min-w-[60px]">
                          <div className="text-xl font-bold text-miami-pink">{10 + i}</div>
                          <div className="text-xs">June</div>
                        </div>

                        <div>
                          <h4 className="font-bold mb-1">AI Agent Workshop {i}</h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            Learn how to build and deploy AI agents with our expert instructors.
                          </p>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3 mr-1" />
                            <span>1:00 PM EST • 60 minutes</span>
                          </div>
                        </div>

                        <div className="ml-auto">
                          <SecondaryCTA href={`/events/workshop-${i}`} size="sm">
                            Register
                          </SecondaryCTA>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <PrimaryCTA href="/events">View All Events</PrimaryCTA>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="projects" className="mt-0">
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                  <h3 className="text-2xl font-bold mb-6">Community Projects</h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {[
                      { title: "AI Agent Framework", image: IMAGES.langGraph1 },
                      { title: "Multi-Agent System", image: IMAGES.agentActions1 },
                      { title: "RAG Implementation", image: IMAGES.buildingBlocks },
                      { title: "Chatbot Builder", image: IMAGES.buildChatbots2 },
                      { title: "Learning Assistant", image: IMAGES.learningProcess },
                      { title: "Agent Evaluation", image: IMAGES.agentActions2 }
                    ].map((project, i) => (
                      <Card key={i}>
                        <div className="relative h-40 w-full">
                          <Image 
                            src={project.image} 
                            alt={project.title} 
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="p-6">
                          <div className="flex items-center mb-4">
                            <div className="p-2 bg-miami-pink/10 rounded-lg mr-3">
                              <Github className="h-5 w-5 text-miami-pink" />
                            </div>
                            <h3 className="font-bold">{project.title}</h3>
                          </div>
                          <p className="text-muted-foreground mb-4">
                            An open-source AI agent project built by our community members.
                          </p>
                          <div className="flex justify-between items-center">
                            <Badge variant="outline">Python</Badge>
                            <SecondaryCTA href={`/projects/community-${i}`}>View Project</SecondaryCTA>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  <div className="text-center">
                    <PrimaryCTA href="/projects">Explore All Projects</PrimaryCTA>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="experts" className="mt-0">
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                  <h3 className="text-2xl font-bold mb-6">Meet Our Community Experts</h3>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    {[
                      { name: "Dr. Sarah Chen", role: "AI Research Lead", image: IMAGES.buildAgent1 },
                      { name: "Alex Rodriguez", role: "LangChain Developer", image: IMAGES.langGraph2 },
                      { name: "Maya Patel", role: "Multi-Agent Systems", image: IMAGES.learningSteps },
                      { name: "James Wilson", role: "AI Agent Architect", image: IMAGES.agentActions1 }
                    ].map((expert, i) => (
                      <div key={i} className="text-center">
                        <div className="relative w-32 h-32 mx-auto mb-4">
                          <Image
                            src={expert.image}
                            alt={expert.name}
                            fill
                            className="rounded-full object-cover"
                          />
                        </div>
                        <h4 className="font-bold mb-1">{expert.name}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{expert.role}</p>
                        <div className="flex justify-center space-x-2">
                          <a href="#" className="text-muted-foreground hover:text-miami-pink transition-colors">
                            <Twitter className="h-4 w-4" />
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-miami-pink transition-colors">
                            <Github className="h-4 w-4" />
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-miami-pink transition-colors">
                            <Linkedin className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <PrimaryCTA href="/experts">Meet All Experts</PrimaryCTA>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Container>
      </Section>

      <Section background="accent" className="py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Join Our Community?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Connect with thousands of AI enthusiasts, get help with your projects, and accelerate your learning
              journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrimaryCTA href="https://discord.gg/agentflow" size="lg">
                Join Discord Community
              </PrimaryCTA>
              <SecondaryCTA href="/events" size="lg">
                Explore Events
              </SecondaryCTA>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-28">
        <Container>
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-miami-pink/80 to-miami-teal/80 mix-blend-multiply"></div>
            <Image 
              src={IMAGES.learningAgents} 
              alt="Join our community" 
              width={1200} 
              height={600}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white p-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Join 5,000+ AI Enthusiasts Today</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto">
                  Connect with fellow developers, share your projects, and accelerate your AI agent journey.
                </p>
                <PrimaryCTA href="https://discord.gg/agentflow" size="lg" className="bg-white text-miami-pink hover:bg-gray-100">
                  Join Our Discord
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

