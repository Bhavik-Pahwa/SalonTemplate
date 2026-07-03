'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { galleryItems } from '@/lib/site-data'

export function GalleryGrid() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)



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
        {galleryItems.map((item, idx) => (
          <div
            key={idx}
            className="break-inside-avoid cursor-pointer rounded-lg overflow-hidden bg-muted hover:opacity-90 transition-opacity"
            onClick={() => setSelectedIdx(idx)}
          >
            <div className="relative w-full h-64">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover w-full h-full"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedIdx !== null && galleryItems[selectedIdx] && (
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
            <div className="relative bg-black rounded-lg overflow-hidden aspect-square sm:aspect-auto sm:h-96 lg:h-[600px]">
              <Image
                src={galleryItems[selectedIdx].src}
                alt={galleryItems[selectedIdx].alt}
                fill
                className="object-cover w-full h-full"
                priority
              />
            </div>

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
              {selectedIdx + 1} / {galleryItems.length}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
