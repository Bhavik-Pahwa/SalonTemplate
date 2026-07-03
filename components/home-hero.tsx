import { businessInfo } from '@/lib/site-data'

export function HomeHero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-gradient-to-b from-secondary to-background overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{
        backgroundImage: 'url(data:image/svg+xml,%3Csvg width="1200" height="800" xmlns="http://www.w3.org/2000/svg"%3E%3Crect fill="%239b7d6f" width="1200" height="800"/%3E%3C/svg%3E)',
      }} />
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 leading-tight">
          {businessInfo.name}
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 font-light tracking-wide">
          {businessInfo.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <a
            href="/gallery"
            className="px-8 py-3 text-foreground border-2 border-foreground hover:bg-foreground hover:text-background transition-colors duration-300 rounded-sm"
          >
            View Gallery
          </a>
          <a
            href="/catalogue"
            className="px-8 py-3 bg-accent text-accent-foreground hover:opacity-90 transition-opacity duration-300 rounded-sm"
          >
            Browse Services
          </a>
        </div>
      </div>
    </section>
  )
}
