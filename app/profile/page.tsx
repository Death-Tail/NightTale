"use client"

import {
  Film,
  TrendingUp,
  List,
  Eye,
  User,
  Instagram,
  Youtube,
  Music2,
  MessageCircle,
  Clock,
  Star,
  Calendar,
  Award,
  Edit2,
  Settings,
} from "lucide-react"
import { AnimeNavBar } from "@/components/AnimeNavBar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const navItems = [
  { name: "Home", url: "/", icon: Film },
  { name: "Discover", url: "/discover", icon: TrendingUp },
  { name: "My Lists", url: "/my-lists", icon: List },
  { name: "Profile", url: "/profile", icon: Eye },
]

const socialLinks = [
  { name: "Instagram", icon: Instagram, url: "#", color: "from-pink-500 to-purple-600" },
  { name: "TikTok", icon: Music2, url: "#", color: "from-cyan-400 to-pink-500" },
  { name: "YouTube", icon: Youtube, url: "#", color: "from-red-500 to-red-600" },
  { name: "Discord", icon: MessageCircle, url: "#", color: "from-indigo-500 to-purple-600" },
]

const favoriteGenres = ["Action", "Sci-Fi", "Thriller", "Drama", "Comedy"]

const recentActivity = [
  { title: "Inception", type: "Movie", action: "Completed", time: "2 hours ago" },
  { title: "Breaking Bad", type: "TV Show", action: "Watching S5E10", time: "1 day ago" },
  { title: "Attack on Titan", type: "Anime", action: "Added to list", time: "3 days ago" },
]

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-black text-white pb-20 md:pb-0 md:pt-16">
      <AnimeNavBar items={navItems} defaultActive="Profile" />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Profile
              </h1>
              <p className="text-xl text-gray-400">Your personal entertainment hub</p>
            </div>
            <Button className="bg-white/10 hover:bg-white/20 border border-white/20">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>

          <Card className="bg-gradient-to-br from-purple-900/40 to-black border border-purple-500/30 rounded-2xl overflow-hidden mb-8">
            {/* Banner */}
            <div className="h-32 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 relative">
              <div className="absolute inset-0 bg-[url('/abstract-gradient-pattern.png')] opacity-20 bg-cover bg-center" />
            </div>

            {/* Profile Info */}
            <div className="px-8 pb-8">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between -mt-16 mb-6">
                <div className="flex items-end gap-6 mb-4 md:mb-0">
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center border-4 border-black shadow-2xl">
                    <User className="w-16 h-16 text-white" />
                  </div>
                  <div className="pb-2">
                    <h2 className="text-3xl font-bold text-white mb-1">Guest User</h2>
                    <p className="text-gray-400">@guestuser • Member since Jan 2025</p>
                  </div>
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>

              <p className="text-gray-300 mb-6 max-w-2xl">
                Movie enthusiast and anime lover. Always looking for the next great story to experience. Currently
                binging sci-fi classics and catching up on seasonal anime.
              </p>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all group"
                  >
                    <social.icon
                      className={`w-5 h-5 bg-gradient-to-r ${social.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform`}
                    />
                    <span className="text-sm text-gray-300">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Left Column - Stats and Achievements */}
            <div className="md:col-span-2 space-y-8">
              <Card className="bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  Statistics
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-black/50 rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/40 transition-colors">
                    <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                      127
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Total Watched</p>
                  </div>
                  <div className="bg-black/50 rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/40 transition-colors">
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                      342h
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Watch Time</p>
                  </div>
                  <div className="bg-black/50 rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/40 transition-colors">
                    <p className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                      4.2
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Avg Rating</p>
                  </div>
                  <div className="bg-black/50 rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/40 transition-colors">
                    <p className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                      23
                    </p>
                    <p className="text-sm text-gray-400 mt-1">This Month</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-400" />
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 rounded-xl bg-black/30 border border-white/5 hover:border-purple-500/30 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                        <Film className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white truncate">{activity.title}</p>
                        <p className="text-sm text-gray-400">{activity.action}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xs text-gray-500">{activity.time}</span>
                        <p className="text-xs text-purple-400 mt-1">{activity.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Column - Genres and Quick Stats */}
            <div className="space-y-8">
              <Card className="bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Star className="w-5 h-5 text-purple-400" />
                  Favorite Genres
                </h3>
                <div className="flex flex-wrap gap-2">
                  {favoriteGenres.map((genre) => (
                    <span
                      key={genre}
                      className="px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 text-sm text-purple-300 hover:border-purple-500/50 transition-colors cursor-pointer"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-400" />
                  This Week
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Movies</span>
                    <span className="text-xl font-bold text-purple-400">5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">TV Episodes</span>
                    <span className="text-xl font-bold text-blue-400">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Anime Episodes</span>
                    <span className="text-xl font-bold text-pink-400">8</span>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 font-semibold">Total Hours</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                        18.5h
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
