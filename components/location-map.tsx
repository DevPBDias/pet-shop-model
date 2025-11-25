"use client"

import { MapPin, Clock, Phone, Navigation, Mail } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function LocationMap() {
  const address = "Rua dos Animais, 123 - Centro, São Paulo - SP, 01234-567"
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
  const wazeUrl = `https://www.waze.com/ul?q=${encodeURIComponent(address)}`

  return (
    <section id="localizacao" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Nossa Localização
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Venha nos visitar! Estamos localizados em um ponto estratégico e de fácil acesso.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mapa Interativo */}
            <div className="order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden shadow-lg h-[450px] bg-muted relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0973!2d-46.6333824!3d-23.5505199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjkiUyA0NsKwMzgnMDAuMiJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização do Pet Shop"
                  className="w-full h-full"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <Card className="shadow-lg backdrop-blur-sm bg-background/95">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                        <p className="font-medium">{address}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* Informações de Contato e Como Chegar */}
            <div className="order-1 lg:order-2 space-y-6">
              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Endereço</h3>
                      <p className="text-foreground/70 text-sm leading-relaxed">{address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-3">Horário de Funcionamento</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-foreground/70">Segunda a Sexta:</span>
                          <span className="font-medium">24 Horas</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-foreground/70">Sábados:</span>
                          <span className="font-medium">24 Horas</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-foreground/70">Domingos e Feriados:</span>
                          <span className="font-medium">24 Horas</span>
                        </div>
                        <div className="mt-3 pt-3 border-t border-border">
                          <p className="text-primary font-semibold">Atendimento 24h - Plantão disponível!</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-foreground/60">Telefone</p>
                        <a href="tel:+5511999999999" className="font-semibold hover:text-primary transition-colors">
                          (11) 99999-9999
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-foreground/60">E-mail</p>
                        <a
                          href="mailto:contato@petshop.com.br"
                          className="font-semibold hover:text-primary transition-colors"
                        >
                          contato@petshop.com.br
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button size="lg" className="w-full" asChild>
                  <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation className="h-4 w-4 mr-2" />
                    Abrir no Google Maps
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                  <a href={wazeUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation className="h-4 w-4 mr-2" />
                    Abrir no Waze
                  </a>
                </Button>
              </div>

              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2 text-sm">Como Chegar:</h4>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Próximo à estação de metrô mais próxima</li>
                    <li>• Estacionamento gratuito disponível</li>
                    <li>• Acesso fácil por transporte público</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
