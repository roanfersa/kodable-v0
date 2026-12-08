"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  BookOpen,
  ChevronsUpDown,
  Clapperboard,
  GraduationCap,
  Home,
  LayoutDashboard,
  Library,
  LogIn,
  LogOut,
  Repeat,
} from "lucide-react"

import { Logo } from "@/components/brand/logo"
import { ProgressRing } from "@/components/progress-ring"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { DEMO_ACCOUNTS, useAuth } from "@/contexts/auth-context"
import { useCatalog } from "@/lib/catalog"
import { useProgress } from "@/lib/storage/progress"

const studentNav = [
  { icon: Home, label: "Início", href: "/" },
  { icon: BookOpen, label: "Cursos", href: "/cursos" },
  { icon: LayoutDashboard, label: "Meu painel", href: "/dashboard" },
]

const instructorNav = [
  { icon: LayoutDashboard, label: "Painel", href: "/instructor/dashboard" },
  { icon: Library, label: "Minhas aulas", href: "/instructor/aulas" },
  { icon: Clapperboard, label: "Gravar aula", href: "/gravador" },
  { icon: BookOpen, label: "Catálogo", href: "/cursos" },
]

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout, login } = useAuth()
  const { setOpenMobile } = useSidebar()
  const catalog = useCatalog()
  const progress = useProgress()
  const isInstructor = user?.role === "instructor"
  const nav = isInstructor ? instructorNav : studentNav

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))

  const startedCourses = catalog.courses
    .map((course) => {
      const ids = course.modules.flatMap((module) => module.lessons.map((lesson) => lesson.id))
      const done = ids.filter((id) => progress.completed[id]).length
      const touched = ids.some((id) => progress.positions[id] !== undefined || progress.completed[id])
      return { course, percent: ids.length ? Math.round((done / ids.length) * 100) : 0, touched }
    })
    .filter((entry) => entry.touched)

  const switchRole = () => {
    const next = isInstructor ? DEMO_ACCOUNTS.student : DEMO_ACCOUNTS.instructor
    login(next.email)
    router.push(next.role === "instructor" ? "/instructor/dashboard" : "/dashboard")
  }

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-4">
        <Link href={isInstructor ? "/instructor/dashboard" : "/"} onClick={() => setOpenMobile(false)}>
          <Logo />
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          {isInstructor && <SidebarGroupLabel>Área do instrutor</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.label}>
                    <Link href={item.href} onClick={() => setOpenMobile(false)}>
                      <item.icon className={isActive(item.href) ? "text-brand" : ""} />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!isInstructor && startedCourses.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Meus cursos</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {startedCourses.map(({ course, percent }) => (
                  <SidebarMenuItem key={course.id}>
                    <SidebarMenuButton asChild isActive={isActive(`/cursos/${course.id}`)} tooltip={course.title}>
                      <Link href={`/cursos/${course.id}`} onClick={() => setOpenMobile(false)}>
                        <ProgressRing value={percent} />
                        <span className="truncate">{course.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3">
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger className="flex w-full items-center gap-3 rounded-md p-2 text-left hover:bg-sidebar-accent">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-sm font-semibold text-brand">
                {user.name.charAt(0).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-slate-100">{user.name}</span>
                <span className="block text-xs text-slate-400">{isInstructor ? "Instrutor" : "Aluno"}</span>
              </span>
              <ChevronsUpDown className="h-4 w-4 text-slate-500" />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="w-60">
              <DropdownMenuLabel className="font-normal">
                <span className="block text-sm font-medium">{user.name}</span>
                <span className="block text-xs text-slate-400">{user.email}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={switchRole}>
                <Repeat className="h-4 w-4" />
                {isInstructor ? "Ver como aluno (demo)" : "Ver como instrutor (demo)"}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  logout()
                  router.push("/")
                }}
                className="text-red-400 focus:text-red-300"
              >
                <LogOut className="h-4 w-4" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="space-y-2 p-1">
            <p className="text-xs text-slate-400">Entre para salvar seu progresso ou gravar aulas como instrutor.</p>
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 rounded-md bg-brand px-3 py-2 text-sm font-medium text-black hover:bg-brand/90"
            >
              <LogIn className="h-4 w-4" />
              Entrar
            </Link>
            <Link
              href="/registro"
              className="flex items-center justify-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
            >
              <GraduationCap className="h-4 w-4" />
              Criar conta
            </Link>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  )
}
