import { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { MapPin, Phone, Clock, Share2 } from 'lucide-react'
import { businessInfo } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Contact | Salon',
  description: 'Get in touch with us. Visit our salon, call, message on WhatsApp, or follow us on Instagram.',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground text-center mb-6">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              We&apos;d love to hear from you. Visit us, call, or reach out online.
            </p>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {/* Address */}
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-lg flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  Location
                </h3>
                <p className="text-muted-foreground">
                  {businessInfo.address}<br />
                  {businessInfo.city}
                </p>
              </div>

              {/* Hours */}
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-lg flex items-center justify-center">
                  <Clock className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  Hours
                </h3>
                <p className="text-muted-foreground">
                  Mon - Fri: {businessInfo.hours.weekday}<br />
                  Sat: {businessInfo.hours.saturday}<br />
                  Sun: {businessInfo.hours.sunday}
                </p>
              </div>

              {/* Contact */}
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-lg flex items-center justify-center">
                  <Phone className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  Contact
                </h3>
                <div className="space-y-2">
                  <a
                    href={`tel:${businessInfo.phone.replace(/\D/g, '')}`}
                    className="text-muted-foreground hover:text-accent transition-colors block"
                  >
                    {businessInfo.phone}
                  </a>
                  <a
                    href={`https://wa.me/${businessInfo.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors block"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="border-t border-border pt-12">
              <h3 className="font-serif text-2xl font-bold text-foreground text-center mb-8">
                Follow Us
              </h3>
              <div className="flex justify-center gap-6">
                <a
                  href={businessInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center text-accent-foreground hover:opacity-90 transition-opacity"
                  aria-label="Instagram"
                >
                  <Share2 className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground text-center mb-8">
              Find Us
            </h2>
            <div className="rounded-lg overflow-hidden h-96 shadow-lg">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.01428222656251%2C40.70589008967061%2C-74.00154113769531%2C40.713216768156396&layer=mapnik&marker=40.75968127991131%2C-74.0079116821289"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
