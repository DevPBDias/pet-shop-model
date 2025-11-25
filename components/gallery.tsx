"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const images = [
  { url: "/modern-pet-shop-interior-red-and-white.jpg", alt: "Pet Shop" },
  { url: "/veterinary-surgery-room-modern-equipment.jpg", alt: "Sala de Cirurgia" },
  { url: "/pet-grooming-salon-professional-equipment.jpg", alt: "Sala de Banho e Tosa" },
  { url: "/pet-hotel-comfortable-suites.jpg", alt: "Hotelaria" },
  { url: "/veterinary-consultation-room-modern.jpg", alt: "Consultório" },
  { url: "/pet-waiting-area-comfortable-modern.jpg", alt: "Recepção" },
]

export function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const previous = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <section id="galeria" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Nossas Instalações
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Conheça nossa estrutura moderna e completa, pensada para o conforto e segurança do seu pet.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden">
            <CardContent className="p-0 relative">
              <div className="aspect-video relative overflow-hidden bg-muted">
                <img
                  src={images[currentIndex].url || "/placeholder.svg"}
                  alt={images[currentIndex].alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">
                  {images[currentIndex].alt}
                </div>
              </div>

              <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4">
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full bg-white/90 hover:bg-white"
                  onClick={previous}
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full bg-white/90 hover:bg-white"
                  onClick={next}
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2 mt-6 justify-center flex-wrap">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? "w-8 bg-primary" : "w-2 bg-border"
                }`}
                aria-label={`Ir para imagem ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
