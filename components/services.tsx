import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Scissors, Stethoscope, ShoppingBag, Home, Heart, Syringe } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Banho e Tosa",
    description: "Banhos terapêuticos, tosa higiênica e estética com produtos premium. Seu pet fica lindo e cheiroso!",
    features: ["Tosa completa", "Hidratação", "Corte de unhas", "Limpeza de ouvidos"],
  },
  {
    icon: Stethoscope,
    title: "Clínica Veterinária",
    description:
      "Consultas, exames, cirurgias e acompanhamento completo da saúde do seu pet com veterinários experientes.",
    features: ["Consultas", "Exames laboratoriais", "Cirurgias", "Raio-X"],
  },
  {
    icon: ShoppingBag,
    title: "Pet Shop",
    description: "Variedade completa de rações, acessórios, brinquedos e produtos para o bem-estar do seu pet.",
    features: ["Rações premium", "Acessórios", "Brinquedos", "Medicamentos"],
  },
  {
    icon: Home,
    title: "Hotelaria",
    description: "Hospedagem confortável e segura para seu pet. Ambiente climatizado com acompanhamento 24 horas.",
    features: ["Suítes individuais", "Recreação", "Alimentação", "Monitoramento"],
  },
  {
    icon: Syringe,
    title: "Vacinação",
    description: "Protocolo completo de vacinas e vermífugos. Mantenha a saúde do seu pet sempre em dia.",
    features: ["V8/V10", "Antirrábica", "Giárdia", "Controle de vacinas"],
  },
  {
    icon: Heart,
    title: "Emergências",
    description: "Atendimento emergencial 24h para casos urgentes. Estamos sempre prontos para ajudar.",
    features: ["Plantão 24h", "UTI", "Internação", "Pronto atendimento"],
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Nossos Serviços
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Tudo que seu pet precisa em um só lugar. Cuidado completo com qualidade e dedicação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="hover:shadow-xl transition-all border-border/50 hover:border-primary/30">
                <CardHeader>
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70 mb-4 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-foreground/60">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                      Agendar Este Serviço
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
