import { Play } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 bg-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Play className="h-6 w-6 text-purple-500" fill="currentColor" />
              <span className="text-xl font-bold text-white">CineTrack</span>
            </div>
            <p className="text-sm text-gray-400">Your ultimate companion for tracking movies, TV shows, and anime.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Discover</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Movies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  TV Shows
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Anime
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Features</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Watchlist
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Ratings
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Reviews
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-purple-400">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-400">
          <p>© 2025 CineTrack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
