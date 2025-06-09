"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, Users, TrendingUp, Clock, Star, Play, PlusCircle, BarChart3, Award } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function InstructorDashboardPage() {
  // Dados simulados do instrutor
  const instructor = {
    name: "Prof. Rafael Mendes",
    email: "rafael.mendes@kodable.com",
    totalStudents: 2988,
    totalCourses: 8,
    totalHours: 218.5,
    averageRating: 4.8,
    monthlyEarnings: 15420,
  }

  // Cursos do instrutor
  const courses = [
    {
      id: 1,
      title: "Desenvolvimento Web Frontend",
      students: 1245,
      rating: 4.9,
      completion: 85,
      revenue: 8750,
      lastUpdated: "2 dias atrás",
    },
    {
      id: 2,
      title: "Backend com Node.js",
      students: 987,
      rating: 4.7,
      completion: 72,
      revenue: 4200,
      lastUpdated: "1 semana atrás",
    },
    {
      id: 3,
      title: "React Avançado",
      students: 756,
      rating: 4.8,
      completion: 90,
      revenue: 2470,
      lastUpdated: "3 dias atrás",
    },
  ]

  // Atividades recentes
  const recentActivities = [
    {
      id: 1,
      type: "enrollment",
      title: "25 novos alunos se inscreveram em 'Frontend'",
      date: "Hoje, 14:30",
    },
    {
      id: 2,
      type: "completion",
      title: "João Silva completou 'React Avançado'",
      date: "Hoje, 12:15",
    },
    {
      id: 3,
      type: "review",
      title: "Nova avaliação 5⭐ em 'Backend com Node.js'",
      date: "Ontem, 18:45",
    },
    {
      id: 4,
      type: "milestone",
      title: "Curso 'Frontend' atingiu 1000+ alunos",
      date: "2 dias atrás, 10:30",
    },
  ]

  return (
    <div className="container py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-200">Dashboard do Instrutor</h1>
        <p className="text-slate-400">Bem-vindo de volta, {instructor.name}</p>
      </div>

      {/* Estatísticas principais */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
            <Users className="h-4 w-4 text-[#4ade80]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{instructor.totalStudents.toLocaleString()}</div>
            <p className="text-xs text-slate-400">+12% em relação ao mês passado</p>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cursos Ativos</CardTitle>
            <BookOpen className="h-4 w-4 text-[#4ade80]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{instructor.totalCourses}</div>
            <p className="text-xs text-slate-400">2 novos este mês</p>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Horas de Conteúdo</CardTitle>
            <Clock className="h-4 w-4 text-[#4ade80]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{instructor.totalHours}h</div>
            <p className="text-xs text-slate-400">+8.5h este mês</p>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{instructor.averageRating}</div>
            <p className="text-xs text-slate-400">Baseado em 1,247 avaliações</p>
          </CardContent>
        </Card>
      </div>

      {/* Ações rápidas */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-slate-200 mb-4">Ações Rápidas</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Button className="h-16 bg-[#4ade80] text-black hover:bg-[#4ade80]/90" asChild>
            <Link href="/gravador">
              <div className="flex items-center gap-3">
                <Play className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Nova Aula</div>
                  <div className="text-sm opacity-80">Gravar conteúdo</div>
                </div>
              </div>
            </Link>
          </Button>

          <Button variant="outline" className="h-16 border-slate-700 text-slate-200 hover:bg-slate-800" asChild>
            <Link href="/instructor/cursos/novo">
              <div className="flex items-center gap-3">
                <PlusCircle className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Novo Curso</div>
                  <div className="text-sm opacity-80">Criar curso</div>
                </div>
              </div>
            </Link>
          </Button>

          <Button variant="outline" className="h-16 border-slate-700 text-slate-200 hover:bg-slate-800" asChild>
            <Link href="/instructor/analises">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Ver Análises</div>
                  <div className="text-sm opacity-80">Relatórios</div>
                </div>
              </div>
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        {/* Meus cursos */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-200">Meus Cursos</h2>
            <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800" asChild>
              <Link href="/instructor/cursos">Ver Todos</Link>
            </Button>
          </div>
          <div className="space-y-4">
            {courses.map((course) => (
              <Card key={course.id} className="border-slate-800 bg-[#1a1a1a] text-slate-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{course.title}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-slate-400">Alunos:</span>
                          <div className="font-medium">{course.students}</div>
                        </div>
                        <div>
                          <span className="text-slate-400">Avaliação:</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-500" />
                            <span className="font-medium">{course.rating}</span>
                          </div>
                        </div>
                        <div>
                          <span className="text-slate-400">Conclusão:</span>
                          <div className="font-medium">{course.completion}%</div>
                        </div>
                        <div>
                          <span className="text-slate-400">Receita:</span>
                          <div className="font-medium text-[#4ade80]">R$ {course.revenue}</div>
                        </div>
                      </div>
                      <div className="mt-3 text-xs text-slate-400">Atualizado {course.lastUpdated}</div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-[#4ade80] hover:bg-slate-800" asChild>
                      <Link href={`/instructor/cursos/${course.id}`}>
                        Gerenciar <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Atividades recentes e estatísticas */}
        <div className="space-y-6">
          <Card className="border-slate-800 bg-[#1a1a1a] text-slate-200">
            <CardHeader>
              <CardTitle>Atividades Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4ade80]/10">
                      {activity.type === "enrollment" && <Users className="h-4 w-4 text-[#4ade80]" />}
                      {activity.type === "completion" && <Award className="h-4 w-4 text-[#4ade80]" />}
                      {activity.type === "review" && <Star className="h-4 w-4 text-[#4ade80]" />}
                      {activity.type === "milestone" && <TrendingUp className="h-4 w-4 text-[#4ade80]" />}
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
              <CardTitle>Receita do Mês</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#4ade80] mb-2">
                R$ {instructor.monthlyEarnings.toLocaleString()}
              </div>
              <p className="text-sm text-slate-400 mb-4">+18% em relação ao mês passado</p>
              <Separator className="bg-slate-800 mb-4" />
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Vendas de cursos</span>
                  <span>R$ 12,340</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Assinaturas PRO</span>
                  <span>R$ 2,580</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Workshops</span>
                  <span>R$ 500</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
