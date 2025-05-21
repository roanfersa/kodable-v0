"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, Clock, Code, Star, Terminal, Calendar, Rocket, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/contexts/auth-context"

export default function Home() {
  const { isLoggedIn, logout } = useAuth()

  // Cursos em destaque
  const featuredCourses = [
    {
      id: 1,
      title: "Desenvolvimento Web Frontend",
      description: "Aprenda HTML, CSS e JavaScript para criar interfaces modernas e responsivas.",
      level: "Iniciante",
      duration: "81.5 hrs",
      progress: "77%",
      students: 1245,
      rating: 4.8,
    },
    {
      id: 2,
      title: "Backend com Node.js",
      description: "Desenvolva APIs robustas e escaláveis utilizando Node.js e Express.",
      level: "Intermediário",
      duration: "75 hrs",
      progress: "0%",
      students: 987,
      rating: 4.7,
    },
    {
      id: 3,
      title: "React Avançado",
      description: "Domine os conceitos avançados do React e crie aplicações complexas.",
      level: "Avançado",
      duration: "62 hrs",
      progress: "0%",
      students: 756,
      rating: 4.9,
    },
  ]

  // Próximos lançamentos de cursos
  const upcomingCourses = [
    {
      id: 1,
      title: "Desenvolvimento Mobile com Flutter",
      date: "Lançamento em 15 de Junho",
      instructor: "Ana Rodrigues",
    },
    {
      id: 2,
      title: "Inteligência Artificial para Desenvolvedores",
      date: "Lançamento em 30 de Junho",
      instructor: "Carlos Mendes",
    },
  ]

  return (
    <div className="container py-6">
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-200">
            {isLoggedIn ? "Bem-vindo de volta!" : "Bem-vindo à Kodable"}
          </h1>
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800" onClick={logout}>
                Sair
              </Button>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-slate-400 hover:text-[#4ade80]">
                  Login
                </Link>
                <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" asChild>
                  <Link href="/registro">Registrar</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="mb-10">
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          {isLoggedIn ? (
            // Seção "Continue aprendendo" - apenas para usuários logados
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] p-6">
              <div className="mb-6 space-y-2">
                <h2 className="text-xl font-bold text-slate-200">Continue aprendendo</h2>
                <p className="text-slate-400">Retome de onde parou no seu último curso</p>
              </div>
              <div className="relative rounded-lg border border-slate-800 bg-[#0a0a0a] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#4ade80]/10">
                      <Code className="h-5 w-5 text-[#4ade80]" />
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-200">Desenvolvimento Web Frontend</h3>
                      <p className="text-sm text-slate-400">Módulo 1: Introdução ao HTML</p>
                    </div>
                  </div>
                  <div className="text-sm text-slate-400">Lição 4 de 16</div>
                </div>
                <div className="mb-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Progresso do curso</span>
                    <span className="font-medium text-[#4ade80]">25%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full bg-[#4ade80]" style={{ width: "25%" }}></div>
                  </div>
                </div>
                <Button className="w-full bg-[#4ade80] text-black hover:bg-[#4ade80]/90" asChild>
                  <Link href="/aula/4">
                    Continuar Aprendendo <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            // Seção "Bem-vindo ao Kodable" - para usuários não logados
            <div className="rounded-lg border border-slate-800 overflow-hidden">
              <div className="relative bg-gradient-to-r from-[#121212] to-[#1a1a1a] p-8">
                {/* Elementos decorativos */}
                <div className="absolute top-0 right-0 h-40 w-40 bg-[#4ade80]/5 blur-3xl rounded-full -mr-10 -mt-10"></div>
                <div className="absolute bottom-0 left-0 h-32 w-32 bg-[#4ade80]/10 blur-2xl rounded-full -ml-10 -mb-10"></div>

                <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#4ade80]/10 px-4 py-1 text-sm font-medium text-[#4ade80]">
                    <Rocket className="h-4 w-4" />
                    <span>Aprenda programação de forma interativa</span>
                  </div>

                  <h2 className="text-4xl font-bold tracking-tight text-slate-50">
                    Domine a <span className="text-[#4ade80]">programação</span> com a Kodable
                  </h2>

                  <p className="text-lg text-slate-300 max-w-xl">
                    Cursos interativos, projetos práticos e uma comunidade ativa para impulsionar sua carreira em
                    tecnologia.
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <Button size="lg" className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" asChild>
                      <Link href="/registro">
                        Comece Agora <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-slate-700 text-slate-200 hover:bg-slate-800"
                      asChild
                    >
                      <Link href="/cursos">Explorar Cursos</Link>
                    </Button>
                  </div>

                  <div className="flex items-center gap-6 pt-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4ade80]/10">
                        <Star className="h-3.5 w-3.5 text-[#4ade80]" />
                      </div>
                      <span className="text-sm text-slate-300">Mais de 50 cursos</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4ade80]/10">
                        <Users className="h-3.5 w-3.5 text-[#4ade80]" />
                      </div>
                      <span className="text-sm text-slate-300">+10.000 alunos</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4ade80]/10">
                        <Code className="h-3.5 w-3.5 text-[#4ade80]" />
                      </div>
                      <span className="text-sm text-slate-300">Certificação reconhecida</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] p-6">
            <div className="mb-6 space-y-2">
              <h2 className="text-xl font-bold text-slate-200">Próximos Lançamentos</h2>
              <p className="text-slate-400">Fique por dentro dos novos cursos</p>
            </div>
            <div className="space-y-4">
              {upcomingCourses.map((course) => (
                <div key={course.id} className="rounded-lg border border-slate-800 p-3">
                  <div className="font-medium text-slate-200">{course.title}</div>
                  <div className="mt-1 flex items-center gap-1.5 text-sm text-[#4ade80]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{course.date}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm text-slate-400">Por {course.instructor}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-[#4ade80]/30 text-[#4ade80] hover:bg-[#4ade80]/10"
                    >
                      Notificar-me
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-200">Cursos em Destaque</h2>
          <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800" asChild>
            <Link href="/cursos">Ver Todos</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <Card key={course.id} className="border-slate-800 bg-[#1a1a1a] text-slate-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-2 py-1 text-xs font-medium text-[#4ade80]">
                    {course.level}
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                </div>
                <CardTitle className="mt-2">{course.title}</CardTitle>
                <CardDescription className="text-slate-400">{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="pb-3">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    <span>{course.students} alunos</span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Progresso</span>
                    <span className="text-[#4ade80]">{course.progress}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full bg-[#4ade80]" style={{ width: course.progress }}></div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="ghost"
                  className="w-full justify-center border border-slate-800 text-[#4ade80] hover:bg-slate-800 hover:text-[#4ade80]"
                  asChild
                >
                  <Link href={`/cursos/${course.id}`}>
                    Ver Curso <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-200">Trilhas de Aprendizado</h2>
          <p className="text-slate-400">Percursos estruturados para desenvolver suas habilidades</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Desenvolvimento Frontend",
              description: "Do básico ao avançado em HTML, CSS, JavaScript e frameworks modernos",
              icon: Code,
              courses: 8,
              level: "Todos os níveis",
            },
            {
              title: "Desenvolvimento Backend",
              description: "APIs, bancos de dados e servidores com Node.js, Python e mais",
              icon: Terminal,
              courses: 6,
              level: "Intermediário",
            },
            {
              title: "Fullstack Developer",
              description: "Domine o desenvolvimento completo de aplicações web modernas",
              icon: BookOpen,
              courses: 12,
              level: "Avançado",
            },
          ].map((track, index) => (
            <div
              key={index}
              className="flex flex-col rounded-lg border border-slate-800 bg-[#1a1a1a] p-6 transition-all hover:border-slate-700"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#4ade80]/10">
                <track.icon className="h-6 w-6 text-[#4ade80]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-200">{track.title}</h3>
              <p className="mb-4 flex-1 text-sm text-slate-400">{track.description}</p>
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-slate-400">{track.courses} cursos</span>
                <span className="text-slate-400">{track.level}</span>
              </div>
              <Button
                variant="outline"
                className="w-full justify-center border-slate-800 text-[#4ade80] hover:bg-slate-800 hover:text-[#4ade80]"
                asChild
              >
                <Link href={`/trilhas/${index + 1}`}>
                  Ver Trilha <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] p-6">
          <div className="grid gap-6 md:grid-cols-[1fr_auto]">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-200">Pronto para começar sua jornada?</h2>
              <p className="text-slate-400">
                Junte-se a milhares de alunos que estão transformando suas carreiras com a Kodable.
              </p>
            </div>
            <div className="flex items-center">
              <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" size="lg" asChild>
                <Link href="/registro">
                  Comece Agora <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
