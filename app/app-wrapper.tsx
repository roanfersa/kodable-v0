"use client"

import { useEffect, type ReactNode } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { Logo } from "@/components/brand/logo"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { AuthProvider, useAuth } from "@/contexts/auth-context"

/** Telas em tela cheia (sem sidebar): autenticação, player e estúdio de gravação. */
const FULLSCREEN_PREFIXES = ["/login", "/registro", "/aula/", "/gravador/"]
/** Telas que exigem uma conta de instrutor. */
const INSTRUCTOR_PREFIXES = ["/instructor", "/gravador"]

function matches(pathname: string, prefixes: string[]) {
  return prefixes.some((prefix) => pathname === prefix.replace(/\/$/, "") || pathname.startsWith(prefix))
}

export function AppWrapper({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <TooltipProvider delayDuration={300}>
        <Layout>{children}</Layout>
        <Toaster position="bottom-center" />
      </TooltipProvider>
    </AuthProvider>
  )
}

function Layout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { ready, user } = useAuth()
  const needsInstructor = matches(pathname, INSTRUCTOR_PREFIXES)
  const allowed = !needsInstructor || user?.role === "instructor"

  useEffect(() => {
    if (ready && !allowed) router.replace(`/login?perfil=instrutor&voltar=${encodeURIComponent(pathname)}`)
  }, [ready, allowed, pathname, router])

  if (needsInstructor && (!ready || !allowed)) {
    return (
      <div className="flex h-screen w-full items-center justify-center text-sm text-slate-400">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        {ready ? "Redirecionando para o login de instrutor…" : "Carregando…"}
      </div>
    )
  }

  const fullscreen = FULLSCREEN_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(prefix))
  if (fullscreen) return <main className="min-h-screen w-full">{children}</main>

  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex min-h-screen w-full min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-slate-800 bg-background/90 px-4 backdrop-blur md:hidden">
          <SidebarTrigger />
          <Link href="/">
            <Logo />
          </Link>
        </header>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </SidebarProvider>
  )
}
