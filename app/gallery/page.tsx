import { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { GalleryGrid } from '@/components/gallery-grid'

export const metadata: Metadata = {
  title: 'Gallery | Salon',
  description: 'Explore our salon space, ambiance, and the care we bring to every client.',
}

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground text-center mb-6">
              Our Space
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              Step into our world. Browse our gallery to feel the ambiance, quality, and care that defines our salon.
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <GalleryGrid />
        </section>
      </main>
      <Footer />
    </>
  )
}
