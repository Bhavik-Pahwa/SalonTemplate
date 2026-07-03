'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export function GalleryGrid() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)

  // Placeholder gallery items
  const items = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    aspect: i % 3 === 0 ? 'square' : i % 2 === 0 ? 'portrait' : 'landscape',
  }))

  const aspectClasses = {
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
  }

  const handlePrev = () => {
    if (selectedIdx === null) return
    setSelectedIdx((selectedIdx - 1 + items.length) % items.length)
  }

  const handleNext = () => {
    if (selectedIdx === null) return
    setSelectedIdx((selectedIdx + 1) % items.length)
  }

  return (
    <>
      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={`break-inside-avoid cursor-pointer rounded-lg overflow-hidden bg-muted hover:opacity-90 transition-opacity ${
              aspectClasses[item.aspect as keyof typeof aspectClasses]
            }`}
            onClick={() => setSelectedIdx(idx)}
          >
            <div className="w-full h-full bg-gradient-to-br from-secondary to-muted" />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            {/* Close button */}
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Main Image */}
            <div className="relative bg-black rounded-lg overflow-hidden aspect-square sm:aspect-auto sm:h-96 lg:h-[600px] bg-gradient-to-br from-secondary to-muted" />

            {/* Navigation */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/10 rounded-lg text-white text-sm font-medium">
              {selectedIdx + 1} / {items.length}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
