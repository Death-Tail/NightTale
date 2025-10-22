"use client"

import { useState } from "react"
import { useAnimation } from "framer-motion"
import { Film, TrendingUp, List, Eye } from "lucide-react"
import { AnimeNavBar } from "@/components/AnimeNavBar"
import { HeroSection } from "@/components/hero-section"
import { MediaCarousel } from "@/components/media-carousel"
import { MediaDetailModal } from "@/components/media-detail-modal"
import { MediaCard } from "@/components/media-card"
import { Footer } from "@/components/footer"
import { MEDIA_ITEMS } from "@/data/media-items"
import type { MediaItem } from "@/types/media"

const navItems = [
  { name: "Home", url: "/", icon: Film },
  { name: "Discover", url: "/discover", icon: TrendingUp },
  { name: "My Lists", url: "/my-lists", icon: List },
  { name: "Profile", url: "/profile", icon: Eye },
]

export default function HomePage() {
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null)
  const [isCarouselActive, setIsCarouselActive] = useState(true)
  const controls = useAnimation()

  const handleClick = (item: MediaItem) => {
    setActiveItem(item)
    setIsCarouselActive(false)
    controls.stop()
  }

  const handleClose = () => {
    setActiveItem(null)
    setIsCarouselActive(true)
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20 md:pb-0 md:pt-16">
      <AnimeNavBar items={navItems} defaultActive="Home" />

      <HeroSection />

      {/* 3D Carousel Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">Trending Now</h2>
          <p className="text-center text-gray-400">Drag to explore our curated collection</p>
        </div>

        <MediaDetailModal item={activeItem} onClose={handleClose} />

        <div className="relative h-[500px] w-full overflow-hidden">
          <MediaCarousel
            handleClick={handleClick}
            controls={controls}
            cards={MEDIA_ITEMS}
            isCarouselActive={isCarouselActive}
          />
        </div>
      </section>

      {/* Featured Grid Section */}
      <section className="py-20 bg-gradient-to-b from-black via-purple-950/10 to-black">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">Top Rated</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEDIA_ITEMS.slice(0, 4).map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
