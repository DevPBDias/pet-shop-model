import { Card, CardContent } from "@/components/ui/card"
import { Clock, Shield, Users, Sparkles } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "Atendimento 24 Horas",
    description: "Estamos sempre disponíveis para emergências e cuidados do seu pet, todos os dias da semana.",
  },
  {
    icon: Shield,
    title: "Profissionais Qualificados",
    description: "Equipe completa de veterinários e especialistas certificados com anos de experiência.",
  },
  {
    icon: Users,
    title: "Cuidado Personalizado",
    description: "Cada pet recebe atenção individual e tratamento adaptado às suas necessidades específicas.",
  },
  {
    icon: Sparkles,
    title: "Instalações Modernas",
    description: "Estrutura completa e equipamentos de última geração para o melhor atendimento.",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="border-border/50 hover:border-primary/30 transition-all hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
