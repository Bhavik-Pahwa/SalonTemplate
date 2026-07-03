import Image from 'next/image'
import { testimonials } from '@/lib/site-data'

export function HomeTestimonials() {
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
              className="p-8 border border-border rounded-lg bg-card hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <p className="text-muted-foreground leading-relaxed mb-6 italic flex-1">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                {testimonial.photo && (
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <Image
                      src={testimonial.photo}
                      alt={testimonial.author}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                )}
                <p className="font-serif font-bold text-foreground">
                  {testimonial.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
