export function HomeTestimonials() {
  const testimonials = [
    {
      quote: 'The stylists here truly understand what I want. Every visit leaves me feeling confident and looking amazing. Highly recommend!',
      author: 'Sarah M.',
    },
    {
      quote: 'Finally found a salon that treats me like family. The attention to detail and professionalism is unmatched. A must-visit!',
      author: 'James K.',
    },
    {
      quote: 'A hidden gem in the neighborhood. The ambiance is calming, the staff is welcoming, and the results speak for themselves.',
      author: 'Emma T.',
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground text-center mb-12">
          What Our Clients Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-8 border border-border rounded-lg bg-card hover:shadow-md transition-shadow duration-300"
            >
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
              <p className="font-serif font-bold text-foreground">
                {testimonial.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
