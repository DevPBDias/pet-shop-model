"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os serviços."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <Button size="lg" className="h-14 w-14 rounded-full shadow-lg bg-[#25D366] hover:bg-[#20BA59] text-white">
        <MessageCircle className="h-6 w-6" />
      </Button>
    </a>
  )
}
