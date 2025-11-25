"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Info, Megaphone, AlertCircle } from "lucide-react"

const announcements = [
  {
    type: "promo",
    icon: Megaphone,
    title: "Campanha de Vacinação",
    description: "Vacina antirrábica com preço especial durante todo o mês. Proteja seu pet!",
    date: "Válido até 30/12/2024",
    badge: "Promoção",
    badgeVariant: "default" as const,
  },
  {
    type: "info",
    icon: Info,
    title: "Novo Horário de Funcionamento",
    description: "A partir de janeiro, nossa loja física funcionará das 8h às 22h. Emergências 24h mantidas.",
    date: "A partir de 01/01/2025",
    badge: "Aviso",
    badgeVariant: "secondary" as const,
  },
  {
    type: "alert",
    icon: AlertCircle,
    title: "Período de Férias - Reservas Hotelaria",
    description: "Garanta a vaga do seu pet para o fim de ano! Vagas limitadas para hotelaria em dezembro.",
    date: "Reservas abertas",
    badge: "Urgente",
    badgeVariant: "destructive" as const,
  },
]

export function Announcements() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge className="mb-4" variant="outline">
            <Megaphone className="h-3 w-3 mr-2" />
            Fique por dentro
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Avisos e Promoções
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Confira nossas novidades, promoções especiais e informações importantes para você e seu pet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {announcements.map((announcement, index) => {
            const Icon = announcement.icon
            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-all border-border/50 hover:border-primary/30 overflow-hidden"
              >
                <div className="h-2 bg-gradient-to-r from-primary via-primary/80 to-primary/60" />
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant={announcement.badgeVariant}>{announcement.badge}</Badge>
                  </div>

                  <h3 className="text-xl font-bold mb-3">{announcement.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed mb-4">{announcement.description}</p>

                  <div className="flex items-center gap-2 text-xs text-foreground/60 mb-4">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{announcement.date}</span>
                  </div>

                  <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                    <a href="https://wa.me/5511999999999">Saiba Mais</a>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
