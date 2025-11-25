import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Award, Heart } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/happy-golden-retriever-and-cat-together-in-modern-.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      </div>

      <div className="container mx-auto px-4 z-10 pt-32 md:pt-36">
        <div className="max-w-3xl">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
            <Clock className="h-3 w-3 mr-2" />
            Atendimento 24 Horas
          </Badge>

          <h1
            className="text-5xl md:text-7xl font-bold mb-6 text-balance"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Cuidamos do Seu Pet Como Se Fosse Nosso
          </h1>

          <p className="text-xl md:text-2xl text-foreground/70 mb-8 leading-relaxed text-pretty">
            Atendimento veterinário completo, banho e tosa profissional, pet shop e hotelaria. Mais de 15 anos cuidando
            com amor dos seus melhores amigos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg h-14 px-8">
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                Fale no WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-lg h-14 px-8 bg-transparent">
              <a href="#servicos">Nossos Serviços</a>
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              <span className="text-foreground/70">Profissionais Certificados</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              <span className="text-foreground/70">+10.000 Pets Atendidos</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-foreground/70">Emergências 24/7</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
