"use client"

import { useState } from "react"
import { Film, TrendingUp, List, Eye, Tv, Clapperboard, Sparkles } from "lucide-react"
import { AnimeNavBar } from "@/components/AnimeNavBar"
import { MediaCard } from "@/components/media-card"
import { Footer } from "@/components/footer"
import { MEDIA_ITEMS } from "@/data/media-items"

const navItems = [
  { name: "Home", url: "/", icon: Film },
  { name: "Discover", url: "/discover", icon: TrendingUp },
  { name: "My Lists", url: "/my-lists", icon: List },
  { name: "Profile", url: "/profile", icon: Eye },
]

type ListStatus = "watching" | "completed" | "plan-to-watch"
type MediaType = "all" | "anime" | "movie" | "tv"

export default function MyListsPage() {
  const [activeStatus, setActiveStatus] = useState<ListStatus>("watching")
  const [activeType, setActiveType] = useState<MediaType>("all")

  const lists = {
    watching: MEDIA_ITEMS.slice(0, 3),
    completed: MEDIA_ITEMS.slice(3, 6),
    "plan-to-watch": MEDIA_ITEMS.slice(6, 8),
  }

  const filteredItems = lists[activeStatus].filter((item) => {
    if (activeType === "all") return true
    return item.type === activeType
  })

  const statusTabs = [
    { id: "watching" as ListStatus, label: "Watching", count: lists.watching.length },
    { id: "completed" as ListStatus, label: "Completed", count: lists.completed.length },
    { id: "plan-to-watch" as ListStatus, label: "Plan to Watch", count: lists["plan-to-watch"].length },
  ]

  const typeFilters = [
    { id: "all" as MediaType, label: "All", icon: Sparkles },
    { id: "anime" as MediaType, label: "Anime", icon: Sparkles },
    { id: "movie" as MediaType, label: "Movies", icon: Clapperboard },
    { id: "tv" as MediaType, label: "TV Shows", icon: Tv },
  ]

  return (
    <div className="min-h-screen bg-black text-white pb-20 md:pb-0 md:pt-16">
      <AnimeNavBar items={navItems} defaultActive="My Lists" />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            My Lists
          </h1>
          <p className="text-xl text-gray-400 mb-12">Organize and track your favorite content</p>

          <div className="flex flex-wrap gap-3 mb-8 border-b border-gray-800 pb-6">
            {statusTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveStatus(tab.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeStatus === tab.id
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50"
                    : "bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                {tab.label}
                <span className="ml-2 px-2 py-0.5 rounded-full bg-black/30 text-xs">{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            {typeFilters.map((filter) => {
              const Icon = filter.icon
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveType(filter.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                    activeType === filter.id
                      ? "bg-purple-600/20 text-purple-400 border border-purple-500/50"
                      : "bg-gray-900/50 text-gray-400 hover:bg-gray-800 hover:text-white border border-gray-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {filter.label}
                </button>
              )
            })}
          </div>

          <div className="mb-12">
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredItems.map((item) => (
                  <MediaCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400 bg-gray-900/30 rounded-2xl border border-gray-800">
                <List className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No items in this list yet</p>
                <p className="text-sm mt-2">Start adding content to organize your collection</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
