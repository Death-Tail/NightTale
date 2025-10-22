"use client"

import { useState } from "react"
import { Film, TrendingUp, List, Eye } from "lucide-react"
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

const mediaTypes = [
  { id: "all", label: "All" },
  { id: "anime", label: "Anime" },
  { id: "movie", label: "Movies" },
  { id: "tv", label: "TV Shows" },
]

const genres = [
  "All Genres",
  "Action",
  "Adventure",
  "Sci-Fi",
  "Fantasy",
  "Dark Fantasy",
  "Romance",
  "Thriller",
  "Mystery",
  "Drama",
  "Crime",
]

export default function DiscoverPage() {
  const [selectedType, setSelectedType] = useState("all")
  const [selectedGenre, setSelectedGenre] = useState("All Genres")

  const filteredItems = MEDIA_ITEMS.filter((item) => {
    const typeMatch = selectedType === "all" || item.type === selectedType
    const genreMatch = selectedGenre === "All Genres" || item.genre.includes(selectedGenre)
    return typeMatch && genreMatch
  })

  return (
    <div className="min-h-screen bg-black text-white pb-20 md:pb-0 md:pt-16">
      <AnimeNavBar items={navItems} defaultActive="Discover" />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Discover
          </h1>
          <p className="text-xl text-gray-400 mb-12">Explore trending movies, TV shows, and anime</p>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Media Type</h3>
            <div className="flex flex-wrap gap-3">
              {mediaTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                    selectedType === type.id
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50"
                      : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Genres</h3>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedGenre === genre
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/50"
                      : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-transparent"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                Results <span className="text-gray-500 text-lg">({filteredItems.length})</span>
              </h2>
            </div>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredItems.map((item) => (
                  <MediaCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No results found for the selected filters</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
