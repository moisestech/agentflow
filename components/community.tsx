"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Users, Video, BookOpen, ArrowRight } from "lucide-react"
import Image from "next/image"
import { IMAGES } from "@/src/constants/images"

export function Community() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Join Our Thriving Community"
          subtitle="Connect with fellow AI agent developers, share knowledge, and accelerate your learning"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <Card className="overflow-hidden border-none shadow-lg">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-miami-pink/10 p-8">
                  <h3 className="text-2xl font-bold mb-4">Why Join Our Community?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <div className="p-2 bg-white rounded-lg mr-4 mt-1">
                        <Users className="h-5 w-5 text-miami-pink" />
                      </div>
                      <div>
                        <h4 className="font-medium">Network with Experts</h4>
                        <p className="text-sm text-muted-foreground">
                          Connect with industry professionals and fellow learners who share your passion for AI agents.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="p-2 bg-white rounded-lg mr-4 mt-1">
                        <MessageSquare className="h-5 w-5 text-miami-pink" />
                      </div>
                      <div>
                        <h4 className="font-medium">Get Instant Help</h4>
                        <p className="text-sm text-muted-foreground">
                          Stuck on a problem? Get quick answers from our community of experts and peers.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="p-2 bg-white rounded-lg mr-4 mt-1">
                        <Video className="h-5 w-5 text-miami-pink" />
                      </div>
                      <div>
                        <h4 className="font-medium">Exclusive Events</h4>
                        <p className="text-sm text-muted-foreground">
                          Access members-only webinars, AMAs with industry leaders, and virtual hackathons.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="p-2 bg-white rounded-lg mr-4 mt-1">
                        <BookOpen className="h-5 w-5 text-miami-pink" />
                      </div>
                      <div>
                        <h4 className="font-medium">Resource Library</h4>
                        <p className="text-sm text-muted-foreground">
                          Browse our extensive collection of tutorials, code samples, and project templates.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="p-8 flex flex-col justify-center">
                  <div className="relative h-48 w-full mb-6 rounded-lg overflow-hidden">
                    <Image 
                      src={IMAGES.learningAgents} 
                      alt="Community members collaborating" 
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-2xl font-bold">Join 5,000+ Members Today</h3>
                    </div>
                  </div>
                  
                  <p className="mb-6">
                    Our Discord community is the perfect place to accelerate your learning, share your projects, and
                    connect with like-minded AI enthusiasts.
                  </p>

                  <div className="space-y-4">
                    <Button className="w-full group" size="lg">
                      <span>Join Discord Community</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>

                    <Button variant="outline" className="w-full" size="lg">
                      <span>Explore Community Projects</span>
                    </Button>
                  </div>

                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Free to join • Active moderators • Code of conduct enforced
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
            <div className="relative h-48">
              <Image 
                src={IMAGES.buildChatbots1} 
                alt="Community events" 
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Weekly Hackathons</h3>
              <p className="text-muted-foreground mb-4">
                Join our weekly hackathons to build AI agents with fellow community members and win prizes.
              </p>
              <Button variant="outline" className="w-full">
                View Schedule
              </Button>
            </div>
          </div>
          
          <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
            <div className="relative h-48">
              <Image 
                src={IMAGES.agentActions1} 
                alt="Expert sessions" 
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Expert AMAs</h3>
              <p className="text-muted-foreground mb-4">
                Get your questions answered by industry experts in our regular Ask Me Anything sessions.
              </p>
              <Button variant="outline" className="w-full">
                Upcoming Sessions
              </Button>
            </div>
          </div>
          
          <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
            <div className="relative h-48">
              <Image 
                src={IMAGES.buildingBlocks} 
                alt="Project showcase" 
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Project Showcase</h3>
              <p className="text-muted-foreground mb-4">
                Share your AI agent projects with the community and get valuable feedback from peers.
              </p>
              <Button variant="outline" className="w-full">
                View Projects
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

