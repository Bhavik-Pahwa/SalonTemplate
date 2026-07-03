import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HomeHero } from '@/components/home-hero'
import { HomeAbout } from '@/components/home-about'
import { HomeWhyUs } from '@/components/home-why-us'
import { HomeServices } from '@/components/home-services'
import { HomeGalleryTeaser } from '@/components/home-gallery-teaser'
import { HomeTestimonials } from '@/components/home-testimonials'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HomeHero />
        <HomeAbout />
        <HomeWhyUs />
        <HomeServices />
        <HomeGalleryTeaser />
        <HomeTestimonials />
      </main>
      <Footer />
    </>
  )
}
