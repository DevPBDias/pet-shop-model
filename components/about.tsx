import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const stats = [
  { number: "15+", label: "Anos de Experiência" },
  { number: "10k+", label: "Pets Atendidos" },
  { number: "24/7", label: "Atendimento" },
  { number: "98%", label: "Clientes Satisfeitos" },
]

const values = [
  "Equipe multidisciplinar com veterinários, tosadores e auxiliares especializados",
  "Estrutura completa: consultórios, sala de cirurgia, internação e UTI",
  "Parceria com laboratórios para exames rápidos e precisos",
  "Produtos e medicamentos de marcas reconhecidas no mercado",
  "Ambiente climatizado e higienizado seguindo protocolos rigorosos",
]

export function About() {
  return (
    <section id="sobre" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              Sobre o Pet Shop
            </h2>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              Há mais de 15 anos, somos referência em cuidados completos para pets. Nossa missão é proporcionar saúde,
              bem-estar e qualidade de vida para cães e gatos, tratando cada animal com o carinho que eles merecem.
            </p>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              Contamos com uma equipe apaixonada por animais e comprometida com a excelência. Cada membro é treinado
              constantemente para oferecer o que há de melhor em medicina veterinária e serviços especializados.
            </p>

            <div className="space-y-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-foreground/70">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div
              className="rounded-2xl overflow-hidden h-80 bg-muted"
              style={{
                backgroundImage: `url('/modern-pet-clinic-interior-with-veterinarians-and-.jpg')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                    <div className="text-sm text-foreground/60">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
