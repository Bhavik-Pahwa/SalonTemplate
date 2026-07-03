import { aboutText } from '@/lib/site-data'

export function HomeAbout() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
          Our Story
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {aboutText}
        </p>
      </div>
    </section>
  )
}
