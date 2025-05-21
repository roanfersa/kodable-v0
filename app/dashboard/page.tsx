import Link from "next/link"
import { ArrowRight, BookOpen, Code, GraduationCap, Terminal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Header } from "@/components/header"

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
    <>
      <Header />
      <div className="container py-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-200">Dashboard</h1>
          <p className="text-slate-400">Acompanhe seu progresso e continue aprendendo</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
            <CardHeader>
              <CardTitle>Cursos em Andamento</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
            <CardHeader>
              <CardTitle>Atividades Recentes</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
            <CardHeader>
              <CardTitle>Cursos Recomendados</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
            <CardHeader>
              <CardTitle>Estatísticas de Aprendizado</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
            <CardHeader>
              <CardTitle>Próximos Eventos</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
