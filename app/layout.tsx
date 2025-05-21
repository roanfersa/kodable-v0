import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"

import { AppWrapper } from "./app-wrapper"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Kodable - Aprenda programação na prática",
  description: "Plataforma de ensino de programação com foco na prática, colaboração e desafios constantes.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  )
}
