import Link from 'next/link'

export function HomeServices() {
  const services = [
    {
      name: 'Premium Hair Styling',
      description: 'Precision cuts and styles tailored to your unique features and preferences',
      tag: 'Popular',
    },
    {
      name: 'Hair Spa & Treatment',
      description: 'Luxurious treatments for healthy, vibrant, and rejuvenated hair',
      tag: 'Signature',
    },
    {
      name: 'Beard Grooming',
      description: 'Expert beard shaping, trimming, and conditioning services',
      tag: null,
    },
    {
      name: 'Skincare Services',
      description: 'Facials and skin treatments designed to enhance your natural glow',
      tag: 'Popular',
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
            Signature Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most sought-after services that keep our clients coming back
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="p-6 border border-border rounded-lg hover:shadow-lg transition-shadow duration-300 bg-card"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-xl font-serif font-bold text-foreground flex-1">
                  {service.name}
                </h3>
                {service.tag && (
                  <span className="text-xs font-medium px-3 py-1 bg-accent text-accent-foreground rounded-full whitespace-nowrap">
                    {service.tag}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/catalogue"
            className="inline-block px-8 py-3 bg-foreground text-background hover:opacity-90 transition-opacity duration-300 rounded-sm font-medium"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
