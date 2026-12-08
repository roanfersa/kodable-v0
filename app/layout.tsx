import type { ReactNode } from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"

import "@/app/globals.css"
import { AppWrapper } from "./app-wrapper"

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: {
    default: "Kodable — aprenda programação editando o código da aula",
    template: "%s · Kodable",
  },
  description:
    "Plataforma de ensino de programação com screencasts interativos: pause a aula, edite o código do instrutor, execute e resolva desafios verificados automaticamente.",
}

export const viewport: Viewport = {
  themeColor: "#121212",
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  )
}
