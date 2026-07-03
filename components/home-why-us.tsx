export function HomeWhyUs() {
  const usp = [
    {
      title: 'Certified Stylists',
      description: 'Expert professionals trained in the latest techniques and trends',
    },
    {
      title: 'Premium Products',
      description: 'Only the finest quality products used for your hair and skin',
    },
    {
      title: 'Hygienic Spaces',
      description: 'Meticulously maintained salon environment with top standards',
    },
    {
      title: '10+ Years Experience',
      description: 'Decades of combined expertise and trusted client relationships',
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground text-center mb-12">
          Why Choose Us
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {usp.map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-2xl text-accent-foreground font-serif">{idx + 1}</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
