"use client"

import type React from "react"
import { usePathname } from "next/navigation"

import { AppSidebar } from "@/components/sidebar"
import { InstructorSidebar } from "@/components/instructor-sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AuthProvider, useAuth } from "@/contexts/auth-context"

// Rotas que não devem mostrar a sidebar
const routesWithoutSidebar = ["/login", "/registro", "/esqueci-senha", "/aula"]

export function AppWrapper({ children }: { children: React.ReactNode }) {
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

// Componente cliente para verificar o pathname e tipo de usuário
function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { userType, isLoggedIn } = useAuth()
  const showSidebar = !routesWithoutSidebar.some((route) => pathname === route || pathname.startsWith(`${route}/`))

  // Debug: log para verificar o userType
  console.log("LayoutContent - userType:", userType, "isLoggedIn:", isLoggedIn, "pathname:", pathname)

  if (!showSidebar) {
    return <main className="flex min-h-screen w-full bg-[#121212]">{children}</main>
  }

  // Se não estiver logado, usa o sidebar padrão
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen w-full bg-[#121212]">
        <AppSidebar />
        <main className="flex-1 w-full overflow-auto">{children}</main>
      </div>
    )
  }

  // Escolhe o sidebar baseado no tipo de usuário
  // Verifica se é instrutor de várias formas para garantir
  const isInstructor = userType === "instructor" || pathname.startsWith("/instructor")

  console.log("LayoutContent - isInstructor:", isInstructor, "userType:", userType)

  return (
    <div className="flex min-h-screen w-full bg-[#121212]">
      {isInstructor ? <InstructorSidebar /> : <AppSidebar />}
      <main className="flex-1 w-full overflow-auto">{children}</main>
    </div>
  )
}
