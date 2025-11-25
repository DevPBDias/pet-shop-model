import { Header } from "@/components/header"
import { PromoBanner } from "@/components/promo-banner"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Announcements } from "@/components/announcements"
import { Services } from "@/components/services"
import { OwnerVideo } from "@/components/owner-video"
import { About } from "@/components/about"
import { Gallery } from "@/components/gallery"
import { Testimonials } from "@/components/testimonials"
import { LocationMap } from "@/components/location-map"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <PromoBanner />
      <div className="pt-[108px]">
        <Hero />
        <Features />
        <Announcements />
        <Services />
        <OwnerVideo />
        <About />
        <Gallery />
        <Testimonials />
        <LocationMap />
        <Contact />
        <Footer />
      </div>
      <WhatsAppButton />
    </main>
  )
}
