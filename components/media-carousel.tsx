"use client"

import { memo } from "react"
import { motion, useMotionValue, useTransform } from "framer-motion"
import type { MediaItem } from "@/types/media"
import { useMediaQuery } from "@/hooks/use-media-query"

const duration = 0.15
const transition = { duration, ease: [0.32, 0.72, 0, 1] }

interface MediaCarouselProps {
  handleClick: (item: MediaItem, index: number) => void
  controls: any
  cards: MediaItem[]
  isCarouselActive: boolean
}

export const MediaCarousel = memo(({ handleClick, controls, cards, isCarouselActive }: MediaCarouselProps) => {
  const isScreenSizeSm = useMediaQuery("(max-width: 640px)")
  const cylinderWidth = isScreenSizeSm ? 1100 : 1800
  const faceCount = cards.length
  const faceWidth = cylinderWidth / faceCount
  const radius = cylinderWidth / (2 * Math.PI)
  const rotation = useMotionValue(0)
  const transform = useTransform(rotation, (value) => `rotate3d(0, 1, 0, ${value}deg)`)

  return (
    <div
      className="flex h-full items-center justify-center bg-gradient-to-b from-black via-purple-950/20 to-black"
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
    >
      <motion.div
        drag={isCarouselActive ? "x" : false}
        className="relative flex h-full origin-center cursor-grab justify-center active:cursor-grabbing"
        style={{
          transform,
          rotateY: rotation,
          width: cylinderWidth,
          transformStyle: "preserve-3d",
        }}
        onDrag={(_, info) => isCarouselActive && rotation.set(rotation.get() + info.offset.x * 0.03)}
        onDragEnd={(_, info) =>
          isCarouselActive &&
          controls.start({
            rotateY: rotation.get(),
            transition: {
              type: "spring",
              stiffness: 100,
              damping: 50,
              mass: 0.5,
            },
          })
        }
        animate={controls}
      >
        {cards.map((item, i) => (
          <motion.div
            key={`key-${item.id}-${i}`}
            className="absolute flex h-full origin-center items-center justify-center rounded-xl bg-black/50 p-2"
            style={{
              width: `${faceWidth}px`,
              transform: `rotateY(${i * (360 / faceCount)}deg) translateZ(${radius}px)`,
            }}
            onClick={() => handleClick(item, i)}
          >
            <motion.img
              src={item.imageUrl}
              alt={item.title}
              layoutId={`img-${item.id}`}
              className="pointer-events-none w-full rounded-xl object-cover aspect-[2/3]"
              layout="position"
              transition={transition}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
})

MediaCarousel.displayName = "MediaCarousel"
