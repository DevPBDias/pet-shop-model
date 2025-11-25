"use client"

import { X, Gift, Sparkles } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="fixed top-20 left-0 right-0 z-40 bg-gradient-to-r from-primary via-primary/95 to-primary/90 text-white py-3 relative overflow-hidden shadow-lg">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="hidden sm:flex items-center justify-center h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm">
              <Gift className="h-5 w-5" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
              <span className="font-bold text-sm sm:text-base flex items-center gap-2">
                <Sparkles className="h-4 w-4 sm:hidden" />
                PROMOÇÃO ESPECIAL
              </span>
              <span className="text-xs sm:text-sm text-white/90">
                <strong className="font-semibold">10% OFF</strong> no primeiro atendimento para novos clientes!
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="bg-white text-primary hover:bg-white/90 font-semibold h-8 px-4 text-xs sm:text-sm"
              asChild
            >
              <a href="https://wa.me/5511999999999?text=Olá! Gostaria de aproveitar a promoção de 10% OFF">
                Aproveitar Agora
              </a>
            </Button>
            <button
              onClick={() => setIsVisible(false)}
              className="h-8 w-8 rounded-full hover:bg-white/20 transition-colors flex items-center justify-center"
              aria-label="Fechar banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
