"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Play } from "lucide-react"
import Image from "next/image"

interface VideoPreviewProps {
  title: string
  description?: string
  thumbnailUrl: string
  videoUrl: string
}

export function VideoPreview({ title, description, thumbnailUrl, videoUrl }: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-xl overflow-hidden shadow-md"
    >
      <div className="relative aspect-video">
        {!isPlaying ? (
          <>
            <Image src={thumbnailUrl || "/placeholder.svg"} alt={title} fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <button
                onClick={() => setIsPlaying(true)}
                className="w-16 h-16 rounded-full bg-miami-pink text-white flex items-center justify-center transition-transform hover:scale-110"
              >
                <Play className="h-8 w-8 fill-current" />
              </button>
            </div>
          </>
        ) : (
          <iframe
            src={videoUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          ></iframe>
        )}
      </div>

      {(title || description) && (
        <div className="p-4">
          {title && <h3 className="font-bold text-lg">{title}</h3>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      )}
    </motion.div>
  )
}

