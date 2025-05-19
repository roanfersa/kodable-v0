import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Code,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  User,
  Terminal,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function DashboardPage() {
  // Dados simulados do aluno
  const student = {
    name: "João Silva",
    email: "joao.silva@exemplo.com",
  }

  // Cursos em andamento
  const activeCourses = [
    {
      id: 1,
      title: "Desenvolvimento Web Frontend",
      progress: 45,
      lastLesson: "HTML semântico",
    },
    {
      id: 3,
      title: "React Avançado",
      progress: 20,
      lastLesson: "Hooks personalizados",
    },
  ]

  // Atividades recentes
  const recentActivities = [
    {
      id: 1,
      type: "lesson",
      title: "Completou a lição: HTML semântico",
      date: "Hoje, 14:30",
    },
    {
      id: 2,
      type: "quiz",
      title: "Completou o quiz: Fundamentos de HTML",
      date: "Ontem, 18:45",
    },
    {
      id: 3,
      type: "challenge",
      title: "Completou o desafio: Criar uma página responsiva",
      date: "2 dias atrás, 10:15",
    },
  ]

  // Cursos recomendados
  const recommendedCourses = [
    {
      id: 2,
      title: "Backend com Node.js",
      level: "Intermediário",
    },
    {
      id: 5,
      title: "Inteligência Artificial com Python",
      level: "Avançado",
    },
  ]

  return (
    <div className="flex min-h-screen bg-[#121212] text-slate-200">
      <aside className="hidden w-64 flex-col border-r border-slate-800 bg-[#1a1a1a] lg:flex">
        <div className="flex h-14 items-center border-b border-slate-800 px-4">
          <Link href="/" className="flex items-center gap-2 font-mono text-lg">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
          </Link>
        </div>
        <nav className="flex-1 overflow-auto py-4">
          <div className="px-4 py-2">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Menu</h2>
            <div className="space-y-1">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 rounded-lg bg-[#4ade80]/10 px-3 py-2 text-[#4ade80] transition-all"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <Link
                href="/dashboard/cursos"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-400 transition-all hover:text-slate-200"
              >
                <BookOpen className="h-4 w-4" />
                Meus Cursos
              </Link>
              <Link
                href="/dashboard/certificados"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-400 transition-all hover:text-slate-200"
              >
                <GraduationCap className="h-4 w-4" />
                Certificados
              </Link>
              <Link
                href="/dashboard/perfil"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-400 transition-all hover:text-slate-200"
              >
                <User className="h-4 w-4" />
                Perfil
              </Link>
              <Link
                href="/dashboard/configuracoes"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-400 transition-all hover:text-slate-200"
              >
                <Settings className="h-4 w-4" />
                Configurações
              </Link>
            </div>
          </div>
        </nav>
        <div className="border-t border-slate-800 p-4">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#4ade80]/10 text-[#4ade80]">
              <User className="h-4 w-4" />
            </div>
            <div className="flex-1 truncate">
              <div className="font-medium">{student.name}</div>
              <div className="text-xs text-slate-400">{student.email}</div>
            </div>
          </div>
          <Button
            variant="outline"
            className="mt-2 w-full justify-start border-slate-700 text-slate-200 hover:bg-slate-800"
            asChild
          >
            <Link href="/logout">
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Link>
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="container py-6">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" asChild>
              <Link href="/cursos">Explorar Cursos</Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="border-b border-slate-800 p-4">
                <h2 className="font-bold text-lg">Cursos em Andamento</h2>
                <p className="text-sm text-slate-400">Continue de onde parou</p>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {activeCourses.map((course) => (
                    <div key={course.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{course.title}</div>
                        <span className="text-sm text-[#4ade80]">{course.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full bg-[#4ade80]" style={{ width: `${course.progress}%` }}></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">Última lição: {course.lastLesson}</span>
                        <Button variant="link" size="sm" className="h-auto p-0 text-[#4ade80]" asChild>
                          <Link href={`/aula/${course.id}`}>
                            Continuar
                            <ArrowRight className="ml-1 h-3 w-3" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="border-b border-slate-800 p-4">
                <h2 className="font-bold text-lg">Atividades Recentes</h2>
                <p className="text-sm text-slate-400">Seu progresso nos últimos dias</p>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4ade80]/10">
                        {activity.type === "lesson" && <BookOpen className="h-4 w-4 text-[#4ade80]" />}
                        {activity.type === "quiz" && <Code className="h-4 w-4 text-[#4ade80]" />}
                        {activity.type === "challenge" && <GraduationCap className="h-4 w-4 text-[#4ade80]" />}
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <p className="text-xs text-slate-400">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="border-b border-slate-800 p-4">
                <h2 className="font-bold text-lg">Cursos Recomendados</h2>
                <p className="text-sm text-slate-400">Com base no seu perfil</p>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {recommendedCourses.map((course) => (
                    <div key={course.id} className="flex items-center gap-4">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#4ade80]/10 text-[#4ade80]">
                        <Terminal className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="font-medium">{course.title}</div>
                        <div className="flex items-center">
                          <span className="text-xs text-slate-400">{course.level}</span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-700 text-slate-200 hover:bg-slate-800"
                        asChild
                      >
                        <Link href={`/cursos/${course.id}`}>Ver</Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="border-b border-slate-800 p-4">
                <h2 className="font-bold text-lg">Estatísticas de Aprendizado</h2>
                <p className="text-sm text-slate-400">Seu progresso nos últimos 30 dias</p>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Horas de estudo</div>
                      <span className="font-bold text-[#4ade80]">24h</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full bg-[#4ade80]" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Lições completadas</div>
                      <span className="font-bold text-[#4ade80]">18/40</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full bg-[#4ade80]" style={{ width: "45%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Desafios concluídos</div>
                      <span className="font-bold text-[#4ade80]">5/12</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full bg-[#4ade80]" style={{ width: "42%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="border-b border-slate-800 p-4">
                <h2 className="font-bold text-lg">Próximos Eventos</h2>
                <p className="text-sm text-slate-400">Webinars e sessões ao vivo</p>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  <div className="rounded-lg border border-slate-800 p-3">
                    <div className="font-medium">Workshop: Desenvolvimento Frontend Moderno</div>
                    <div className="mt-1 text-sm text-slate-400">Amanhã, 19:00 - 21:00</div>
                    <Separator className="my-2 bg-slate-800" />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">Com Rafael Mendes</span>
                      <Button size="sm" className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">
                        Participar
                      </Button>
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 p-3">
                    <div className="font-medium">Q&A: Carreira em Desenvolvimento Web</div>
                    <div className="mt-1 text-sm text-slate-400">Sexta, 18:00 - 19:30</div>
                    <Separator className="my-2 bg-slate-800" />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">Com Juliana Santos</span>
                      <Button size="sm" className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">
                        Participar
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
