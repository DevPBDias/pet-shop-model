"use client"

import { Play, Quote, Award, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

export function OwnerVideo() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Video Section */}
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 relative">
                  {/* Video thumbnail */}
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/professional-veterinarian-with-pets-in-modern-clin.jpg')`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                  </div>

                  {/* Play button overlay */}
                  {!isPlaying && (
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="absolute inset-0 flex items-center justify-center z-10 group"
                      aria-label="Reproduzir vídeo"
                    >
                      <div className="h-20 w-20 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all shadow-lg">
                        <Play className="h-8 w-8 text-white ml-1" fill="white" />
                      </div>
                    </button>
                  )}

                  {/* Video player (quando clicado) */}
                  {isPlaying && (
                    <div className="absolute inset-0 bg-black">
                      <video className="w-full h-full" controls autoPlay poster="/professional-veterinarian.jpg">
                        <source src="/video-proprietario.mp4" type="video/mp4" />
                        Seu navegador não suporta vídeos.
                      </video>
                    </div>
                  )}

                  {/* Duration badge */}
                  <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold">
                    2:30 min
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 h-24 w-24 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-4 -left-4 h-32 w-32 bg-primary/10 rounded-full blur-3xl" />
              </div>
            </div>

            {/* Content Section */}
            <div className="order-1 lg:order-2">
              <div className="mb-6">
                <Quote className="h-10 w-10 text-primary/30 mb-4" />
                <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                  Conheça Nossa História
                </h2>
                <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                  Dr. Carlos Silva, fundador do Pet Shop, compartilha sua paixão por cuidar de animais e a missão de
                  oferecer o melhor atendimento para cada pet que passa por nossas portas.
                </p>
                <p className="text-foreground/60 leading-relaxed mb-8">
                  Com mais de 15 anos de dedicação, construímos um espaço onde amor, profissionalismo e tecnologia se
                  encontram para proporcionar a melhor experiência para você e seu melhor amigo.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <Card className="border-primary/20">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">15+</div>
                      <div className="text-xs text-foreground/60">Anos de Experiência</div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-primary/20">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">10K+</div>
                      <div className="text-xs text-foreground/60">Pets Atendidos</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Button size="lg" className="w-full sm:w-auto" asChild>
                <a href="#sobre">Conheça Nossa Equipe</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
