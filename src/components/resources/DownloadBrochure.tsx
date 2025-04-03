"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"

interface DownloadBrochureProps {
  title: string
  description: string
  fileUrl: string
  fileName: string
  icon?: React.ReactNode
}

export function DownloadBrochure({
  title,
  description,
  fileUrl,
  fileName,
  icon = <FileText className="h-5 w-5 text-miami-pink" />,
}: DownloadBrochureProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="card-hover">
        <CardContent className="p-4">
          <div className="flex items-start">
            <div className="p-2 bg-miami-pink/10 rounded-lg mr-3 flex-shrink-0">{icon}</div>
            <div>
              <h3 className="font-medium">{title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{description}</p>
              <Button
                variant="outline"
                size="sm"
                className="text-miami-pink border-miami-pink hover:bg-miami-pink/10"
                onClick={() => window.open(fileUrl, "_blank")}
              >
                <Download className="h-4 w-4 mr-2" />
                Download {fileName}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

