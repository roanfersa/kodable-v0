"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  BookOpen,
  Code,
  LayoutDashboard,
  MessageSquare,
  Mic,
  PlusCircle,
  Settings,
  Users,
  Video,
  Crown,
  ChevronDown,
  TrendingUp,
  Calendar,
  HelpCircle,
  Upload,
  Library,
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
function InstructorProfileHeader() {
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
        <div className="text-xs text-[#4ade80]">Instrutor</div>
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

export function InstructorSidebar() {
  const pathname = usePathname()
  const { isLoggedIn } = useAuth()

  // Função para verificar se um caminho está ativo
  const isActive = (href: string) => {
    if (pathname === href) return true
    if (href !== "/" && pathname?.startsWith(href + "/")) return true
    return false
  }

  // Dados simulados de cursos do instrutor
  const instructorCourses = [
    { id: 1, title: "Desenvolvimento Web Frontend", href: "/instructor/cursos/1", students: 1245, completion: 85 },
    { id: 2, title: "Backend com Node.js", href: "/instructor/cursos/2", students: 987, completion: 72 },
    { id: 3, title: "React Avançado", href: "/instructor/cursos/3", students: 756, completion: 90 },
  ]

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/instructor/dashboard" },
    { icon: BookOpen, label: "Meus Cursos", href: "/instructor/cursos" },
    { icon: Video, label: "Gravar Nova Aula", href: "/gravador" },
    { icon: Library, label: "Biblioteca de Conteúdo", href: "/instructor/biblioteca" },
    { icon: Users, label: "Alunos", href: "/instructor/alunos" },
    { icon: BarChart3, label: "Análises", href: "/instructor/analises" },
    { icon: MessageSquare, label: "Feedback", href: "/instructor/feedback" },
    { icon: Calendar, label: "Agenda", href: "/instructor/agenda" },
  ]

  const quickActions = [
    { icon: PlusCircle, label: "Novo Curso", href: "/instructor/cursos/novo" },
    { icon: Mic, label: "Nova Aula", href: "/gravador" },
    { icon: Upload, label: "Upload de Material", href: "/instructor/upload" },
  ]

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-slate-800">
        {isLoggedIn ? (
          // Mostra o perfil do instrutor quando logado
          <InstructorProfileHeader />
        ) : (
          // Mostra o logo quando não logado
          <div className="flex items-center gap-2 px-4 py-3 font-mono text-lg">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
            <span className="text-xs bg-[#4ade80]/10 text-[#4ade80] px-2 py-1 rounded">INSTRUCTOR</span>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        {/* Menu Principal */}
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={item.label}
                className={`transition-all duration-200 ${
                  isActive(item.href)
                    ? "bg-[#4ade80]/10 border-l-2 border-[#4ade80] font-medium"
                    : "hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
                }`}
              >
                <Link href={item.href}>
                  <item.icon className={`h-5 w-5 ${isActive(item.href) ? "text-[#4ade80]" : ""}`} />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        {/* Ações Rápidas */}
        <div className="mt-6 px-3">
          <div className="mb-2 px-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Ações Rápidas</h3>
          </div>
          <SidebarMenu>
            {quickActions.map((action) => (
              <SidebarMenuItem key={action.href}>
                <SidebarMenuButton
                  asChild
                  tooltip={action.label}
                  className="transition-all duration-200 hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
                >
                  <Link href={action.href}>
                    <action.icon className="h-4 w-4 text-[#4ade80]" />
                    <span className="text-sm">{action.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>

        {/* Seção de cursos do instrutor */}
        <div className="mt-6 px-3">
          <div className="mb-2 flex items-center justify-between px-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Meus Cursos</h3>
            <Link href="/instructor/cursos" className="text-xs text-[#4ade80] hover:underline">
              Ver todos
            </Link>
          </div>
          <SidebarMenu>
            {instructorCourses.map((course) => (
              <SidebarMenuItem key={course.id}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(course.href)}
                  tooltip={`${course.title} - ${course.students} alunos`}
                  className={`transition-all duration-200 ${
                    isActive(course.href)
                      ? "bg-[#4ade80]/10 border-l-2 border-[#4ade80] font-medium"
                      : "hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
                  }`}
                >
                  <Link href={course.href}>
                    <div className="flex h-5 w-5 items-center justify-center rounded bg-[#4ade80]/10">
                      <BookOpen className="h-3 w-3 text-[#4ade80]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="truncate text-sm">{course.title}</span>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Users className="h-3 w-3" />
                        <span>{course.students}</span>
                        <span>•</span>
                        <span>{course.completion}% conclusão</span>
                      </div>
                    </div>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>

        {/* Estatísticas Rápidas */}
        <div className="mt-6 px-3">
          <div className="rounded-lg border border-slate-800 bg-[#0a0a0a] p-3">
            <h4 className="text-xs font-semibold text-slate-300 mb-3">Estatísticas do Mês</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Total de Alunos</span>
                <span className="font-medium text-[#4ade80]">2,988</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Horas de Conteúdo</span>
                <span className="font-medium text-slate-200">218.5h</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Taxa de Conclusão</span>
                <span className="font-medium text-[#4ade80]">82%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Avaliação Média</span>
                <div className="flex items-center gap-1">
                  <span className="font-medium text-yellow-500">4.8</span>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div key={star} className="h-2.5 w-2.5">
                        <svg viewBox="0 0 20 20" fill="currentColor" className="text-yellow-500">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-800 p-4">
        {/* Botão PRO para Instrutores */}
        <div className="mb-4 overflow-hidden rounded-lg border border-[#4ade80]/30 bg-gradient-to-r from-[#4ade80]/10 to-[#4ade80]/20">
          <div className="p-4">
            <div className="mb-2 flex items-center gap-2">
              <Crown className="h-5 w-5 text-[#4ade80]" />
              <span className="font-bold text-[#4ade80]">Instructor PRO</span>
            </div>
            <p className="mb-3 text-sm text-slate-300">
              Desbloqueie análises avançadas, ferramentas de IA e recursos premium para instrutores.
            </p>
            <Link href="/instructor/pro" className="group block transition-transform duration-200 hover:scale-[1.02]">
              <div className="flex items-center justify-center gap-2 rounded-md bg-[#4ade80] px-3 py-2 text-sm font-medium text-black transition-all hover:bg-[#4ade80]/90">
                <TrendingUp className="h-4 w-4" />
                <span>Upgrade PRO</span>
              </div>
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href="/instructor/configuracoes"
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-all duration-200 ${
              isActive("/instructor/configuracoes")
                ? "bg-[#4ade80]/10 border-l-2 border-[#4ade80] font-medium text-slate-200"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
            }`}
          >
            <Settings className={`h-4 w-4 ${isActive("/instructor/configuracoes") ? "text-[#4ade80]" : ""}`} />
            <span>Configurações</span>
          </Link>
          <Link
            href="/instructor/ajuda"
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-all duration-200 ${
              isActive("/instructor/ajuda")
                ? "bg-[#4ade80]/10 border-l-2 border-[#4ade80] font-medium text-slate-200"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 hover:translate-x-1"
            }`}
          >
            <HelpCircle className={`h-4 w-4 ${isActive("/instructor/ajuda") ? "text-[#4ade80]" : ""}`} />
            <span>Ajuda & Suporte</span>
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
