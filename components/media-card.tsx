"use client"

import { Star, Plus } from "lucide-react"
import type { MediaItem } from "@/types/media"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CardHoverReveal, CardHoverRevealMain, CardHoverRevealContent } from "@/components/card-hover-reveal"

interface MediaCardProps {
  item: MediaItem
}

export function MediaCard({ item }: MediaCardProps) {
  return (
    <CardHoverReveal className="h-[400px] rounded-xl">
      <CardHoverRevealMain>
        <img
          src={item.imageUrl || "/placeholder.svg"}
          alt={item.title}
          className="inline-block size-full object-cover"
        />
      </CardHoverRevealMain>
      <CardHoverRevealContent className="space-y-3 rounded-2xl bg-black/90 border border-purple-500/30">
        <div>
          <Badge className="mb-2 bg-purple-600">{item.type}</Badge>
          <h3 className="text-lg font-bold text-white">{item.title}</h3>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
          <span>{item.rating}</span>
          <span>•</span>
          <span>{item.year}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {item.genre.map((g) => (
            <Badge key={g} variant="outline" className="border-purple-500/50 text-xs">
              {g}
            </Badge>
          ))}
        </div>
        <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
          <Plus className="h-3 w-3 mr-1" />
          Add to Watchlist
        </Button>
      </CardHoverRevealContent>
    </CardHoverReveal>
  )
}
