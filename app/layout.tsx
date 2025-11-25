import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Pet Shop - Pet Shop & Clínica Veterinária 24 Horas",
  description:
    "Cuidado completo para seu pet: banho, tosa, veterinário, pet shop e hotelaria. Atendimento 24 horas com profissionais qualificados.",
  keywords: "pet shop, veterinário, banho e tosa, hotelaria pet, clínica veterinária 24h",
  openGraph: {
    title: "Pet Shop - Cuidado Completo 24h",
    description: "O melhor em cuidados para seu pet. Atendimento 24 horas.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
