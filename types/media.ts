export interface MediaItem {
  id: string
  title: string
  type: "movie" | "tv" | "anime"
  imageUrl: string
  rating: number
  year: string
  genre: string[]
  description: string
  externalUrl: string
}
