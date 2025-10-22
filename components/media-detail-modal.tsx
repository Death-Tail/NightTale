"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Star, Plus, ExternalLink } from "lucide-react"
import type { MediaItem } from "@/types/media"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface MediaDetailModalProps {
  item: MediaItem | null
  onClose: () => void
}

export function MediaDetailModal({ item, onClose }: MediaDetailModalProps) {
  if (!item) return null

  return (
    <AnimatePresence mode="sync">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      >
        <motion.div
          layoutId={`img-container-${item.id}`}
          className="relative max-w-4xl w-full bg-gradient-to-br from-purple-900/50 to-black border border-purple-500/30 rounded-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <motion.img
              layoutId={`img-${item.id}`}
              src={item.imageUrl}
              alt={item.title}
              className="w-full rounded-lg aspect-[2/3] object-cover"
            />
            <div className="flex flex-col justify-between">
              <div>
                <Badge className="mb-4 bg-purple-600">{item.type}</Badge>
                <h3 className="text-3xl font-bold mb-2 text-white">{item.title}</h3>
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                  <span>{item.year}</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span>{item.rating}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.genre.map((g) => (
                    <Badge key={g} variant="outline" className="border-purple-500/50">
                      {g}
                    </Badge>
                  ))}
                </div>
                <p className="text-gray-300 mb-6">{item.description}</p>
              </div>
              <div className="flex gap-3">
                <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Add to List
                </Button>
                <Button variant="outline" className="border-purple-500 bg-transparent" asChild>
                  <a href={item.externalUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
