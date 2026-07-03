import Link from 'next/link'

export function HomeGalleryTeaser() {
  const images = [
    'bg-muted',
    'bg-secondary',
    'bg-muted',
    'bg-secondary',
    'bg-muted',
    'bg-secondary',
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
            Our Space
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Step into our world of style and sophistication
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
          {images.map((_, idx) => (
            <div
              key={idx}
              className={`aspect-square rounded-lg ${_} animate-pulse`}
            />
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/gallery"
            className="inline-block px-8 py-3 bg-accent text-accent-foreground hover:opacity-90 transition-opacity duration-300 rounded-sm font-medium"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
