import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Ana Paula Silva",
    pet: "Thor (Golden Retriever)",
    text: "Equipe maravilhosa! Meu Thor teve uma emergência de madrugada e fomos muito bem atendidos. A veterinária foi super atenciosa e resolveu tudo rapidinho. Recomendo muito!",
    rating: 5,
  },
  {
    name: "Carlos Eduardo",
    pet: "Mimi (Persa)",
    text: "Levo minha Mimi para banho e tosa há mais de 2 anos. O cuidado que eles têm com ela é incrível, sempre volta linda! E o pet shop tem tudo que preciso.",
    rating: 5,
  },
  {
    name: "Mariana Costa",
    pet: "Bob (Shih Tzu)",
    text: "Lugar perfeito para deixar meu Bob quando viajo. A hotelaria é impecável, com espaço para brincar e muito carinho. Fico tranquila sabendo que ele está bem cuidado.",
    rating: 5,
  },
  {
    name: "Roberto Almeida",
    pet: "Luna (SRD)",
    text: "Atendimento excepcional! A Luna fez uma cirurgia e todo acompanhamento foi perfeito. Profissionais competentes e instalações de primeira. Virou minha clínica de confiança.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            O Que Dizem Nossos Clientes
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            A satisfação de quem confia em nós é nossa maior recompensa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/70 mb-4 leading-relaxed text-sm">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-foreground/60">{testimonial.pet}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
