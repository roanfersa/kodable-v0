"use client"

import type React from "react"
import { usePathname } from "next/navigation"

import { AppSidebar } from "@/components/sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AuthProvider } from "@/contexts/auth-context"

// Rotas que não devem mostrar a sidebar
const routesWithoutSidebar = ["/login", "/registro", "/esqueci-senha", "/aula"]

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <AuthProvider>
        <SidebarProvider>
          <LayoutContent>{children}</LayoutContent>
        </SidebarProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

// Componente cliente para verificar o pathname
function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const showSidebar = !routesWithoutSidebar.some((route) => pathname === route || pathname.startsWith(`${route}/`))

  if (!showSidebar) {
    return <main className="flex min-h-screen bg-[#121212]">{children}</main>
  }

  return (
    <div className="flex min-h-screen bg-[#121212]">
      <AppSidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
