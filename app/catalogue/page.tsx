import { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CatalogueView } from '@/components/catalogue-view'

export const metadata: Metadata = {
  title: 'Services | Salon',
  description: 'Explore our complete menu of services for men and women. Hair, skincare, nails, makeup, and spa treatments.',
}

export default function CataloguePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground text-center mb-6">
              Our Services
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              From hair and skincare to spa treatments, we offer a complete range of services for men and women.
            </p>
          </div>
        </section>

        {/* Catalogue */}
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <CatalogueView />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
