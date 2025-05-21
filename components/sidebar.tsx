"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen,
  Code,
  GraduationCap,
  Home,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Users,
  Video,
  Crown,
  Sparkles,
  ChevronDown,
} from "lucide-react"

import { useAuth } from "@/contexts/auth-context"

// Componente de ícone de progresso do curso
function CourseProgressIcon({ progress }: { progress: number }) {
  return (
    <div className="relative flex h-5 w-5 items-center justify-center">
      {/* Círculo de fundo */}
      <svg className="absolute h-5 w-5" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-700" />
      </svg>

      {/* Círculo de progresso */}
      <svg className="absolute h-5 w-5 -rotate-90 transform" viewBox="0 0 24 24">
        <circle
          cx="12"
          cy="12"
          r="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray={`${progress * 0.628} 100`}
          className="text-[#4ade80]"
        />
      </svg>

      {/* Ponto central */}
      <div className={`h-1.5 w-1.5 rounded-full ${progress > 0 ? "bg-[#4ade80]" : "bg-slate-700"}`} />
    </div>
  )
}

// Componente de perfil do usuário para o cabeçalho
function UserProfileHeader() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <div className="relative h-8 w-8 overflow-hidden rounded-full border border-slate-700">
        <img src={user.image || "/placeholder.svg"} alt="Foto de perfil" className="h-full w-full object-cover" />
        <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#4ade80] border border-[#121212]"></div>
      </div>
      <div className="flex-1">
        <span className="text-sm font-medium text-slate-200">{user.name}</span>
      </div>
      <ChevronDown className="h-4 w-4 text-slate-400" />
    </div>
  )
}

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function AppSidebar() {
  const pathname = usePathname()
  const { isLoggedIn } = useAuth()

  // Função para verificar se um caminho está ativo
  const isActive = (href: string) => {
    // Verifica se o pathname atual corresponde exatamente ao href
    // ou se é uma subpágina (por exemplo, /cursos/1 corresponde a /cursos)
    if (pathname === href) return true
    if (href !== "/" && pathname?.startsWith(href + "/")) return true
    return false
  }

  // Dados simulados de cursos inscritos
  const enrolledCourses = [
    { id: 1, title: "Desenvolvimento Web Frontend", href: "/cursos/1", progress: 75 }, // 75% completo
    { id: 2, title: "Backend com Node.js", href: "/cursos/2", progress: 30 }, // 30% completo
    { id: 3, title: "React Avançado", href: "/cursos/3", progress: 10 }, // 10% completo
  ]

  const menuItems = [
    { icon: Home, label: "Início", href: "/" },
    { icon: BookOpen, label: "Cursos", href: "/cursos" },
    { icon: LayoutDashboard, label: "Meu Dashboard", href: "/dashboard" },
    { icon: Video, label: "Aulas ao Vivo", href: "/aulas-ao-vivo" },
    { icon: MessageSquare, label: "Comunidade", href: "/comunidade" },
    { icon: GraduationCap, label: "Certificados", href: "/certificados" },
    { icon: Users, label: "KodeMentor (em breve)", href: "#", disabled: true },
  ]

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-slate-800">
        {isLoggedIn ? (
          // Mostra o perfil do usuário quando logado
          <UserProfileHeader />
        ) : (
          // Mostra o logo quando não logado
          <div className="flex items-center gap-2 px-4 py-3 font-mono text-lg">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
          </div>
        )}
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild={!item.disabled}
                isActive={isActive(item.href)}
                tooltip={item.label}
                className={`transition-all duration-200 ${
                  item.disabled
                    ? "opacity-50 cursor-not-allowed"
                    : isActive(item.href)
                      ? "bg-[#4ade80]/10 border-l-2 border-[#4ade80] font-medium"
                      : "hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
                }`}
              >
                {item.disabled ? (
                  <div className="flex items-center gap-2 px-3 py-2">
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </div>
                ) : (
                  <Link href={item.href}>
                    <item.icon className={`h-5 w-5 ${isActive(item.href) ? "text-[#4ade80]" : ""}`} />
                    <span>{item.label}</span>
                  </Link>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        {/* Seção de cursos inscritos */}
        <div className="mt-6 px-3">
          <div className="mb-2 flex items-center justify-between px-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Meus Cursos</h3>
            <Link href="/cursos" className="text-xs text-[#4ade80] hover:underline">
              Ver todos
            </Link>
          </div>
          <SidebarMenu>
            {enrolledCourses.map((course) => (
              <SidebarMenuItem key={course.id}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(course.href)}
                  tooltip={course.title}
                  className={`transition-all duration-200 ${
                    isActive(course.href)
                      ? "bg-[#4ade80]/10 border-l-2 border-[#4ade80] font-medium"
                      : "hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
                  }`}
                >
                  <Link href={course.href}>
                    <CourseProgressIcon progress={course.progress} />
                    <span className="truncate">{course.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>
      </SidebarContent>
      <SidebarFooter className="border-t border-slate-800 p-4">
        {/* Botão PRO chamativo */}
        <div className="mb-4 overflow-hidden rounded-lg border border-[#4ade80]/30 bg-gradient-to-r from-[#4ade80]/10 to-[#4ade80]/20">
          <div className="p-4">
            <div className="mb-2 flex items-center gap-2">
              <Crown className="h-5 w-5 text-[#4ade80]" />
              <span className="font-bold text-[#4ade80]">Kodable PRO</span>
            </div>
            <p className="mb-3 text-sm text-slate-300">
              Desbloqueie todos os cursos e recursos exclusivos com nossa assinatura premium.
            </p>
            <Link href="/pro" className="group block transition-transform duration-200 hover:scale-[1.02]">
              <div className="flex items-center justify-center gap-2 rounded-md bg-[#4ade80] px-3 py-2 text-sm font-medium text-black transition-all hover:bg-[#4ade80]/90">
                <Sparkles className="h-4 w-4" />
                <span>Tornar-se PRO</span>
              </div>
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href="/configuracoes"
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-all duration-200 ${
              isActive("/configuracoes")
                ? "bg-[#4ade80]/10 border-l-2 border-[#4ade80] font-medium text-slate-200"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
            }`}
          >
            <Settings className={`h-4 w-4 ${isActive("/configuracoes") ? "text-[#4ade80]" : ""}`} />
            <span>Configurações</span>
          </Link>
          <Link
            href="/ajuda"
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-all duration-200 ${
              isActive("/ajuda")
                ? "bg-[#4ade80]/10 border-l-2 border-[#4ade80] font-medium text-slate-200"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
            }`}
          >
            <Users className={`h-4 w-4 ${isActive("/ajuda") ? "text-[#4ade80]" : ""}`} />
            <span>Suporte</span>
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
