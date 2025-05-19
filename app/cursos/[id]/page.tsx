import Link from "next/link"
import { ArrowLeft, BookOpen, Clock, Code, Star, Users, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CoursePage({ params }: { params: { id: string } }) {
  // Simulando dados do curso
  const course = {
    id: Number.parseInt(params.id),
    title: "Desenvolvimento Web Frontend",
    description:
      "Aprenda HTML, CSS e JavaScript para criar interfaces modernas e responsivas. Este curso abrange desde os conceitos básicos até técnicas avançadas de desenvolvimento frontend.",
    level: "Iniciante",
    category: "Frontend",
    rating: 4.8,
    students: 1245,
    duration: "81.5 hrs",
    progress: "77%",
    modules: [
      {
        id: 1,
        title: "Introdução ao HTML",
        completed: true,
        lessons: [
          { id: 1, title: "Estrutura básica de um documento HTML", duration: "15 min", completed: true },
          { id: 2, title: "Tags e elementos HTML", duration: "20 min", completed: true },
          { id: 3, title: "Formulários e inputs", duration: "25 min", completed: true },
          { id: 4, title: "HTML semântico", duration: "30 min", completed: false },
        ],
      },
      {
        id: 2,
        title: "CSS Fundamentals",
        completed: false,
        lessons: [
          { id: 5, title: "Seletores e propriedades CSS", duration: "20 min", completed: false },
          { id: 6, title: "Box model e layout", duration: "25 min", completed: false },
          { id: 7, title: "Flexbox e Grid", duration: "35 min", completed: false },
          { id: 8, title: "Responsividade e media queries", duration: "30 min", completed: false },
        ],
      },
      {
        id: 3,
        title: "JavaScript Básico",
        completed: false,
        lessons: [
          { id: 9, title: "Variáveis e tipos de dados", duration: "20 min", completed: false },
          { id: 10, title: "Funções e escopo", duration: "25 min", completed: false },
          { id: 11, title: "Manipulação do DOM", duration: "30 min", completed: false },
          { id: 12, title: "Eventos e listeners", duration: "25 min", completed: false },
        ],
      },
      {
        id: 4,
        title: "Projeto Prático",
        completed: false,
        lessons: [
          { id: 13, title: "Planejamento do projeto", duration: "15 min", completed: false },
          { id: 14, title: "Implementação da estrutura HTML", duration: "30 min", completed: false },
          { id: 15, title: "Estilização com CSS", duration: "35 min", completed: false },
          { id: 16, title: "Adicionando interatividade com JavaScript", duration: "40 min", completed: false },
        ],
      },
    ],
    instructor: {
      name: "Rafael Mendes",
      role: "Desenvolvedor Frontend Senior",
      bio: "Desenvolvedor com mais de 10 anos de experiência em desenvolvimento web. Especialista em React e ecossistema JavaScript moderno.",
    },
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#121212] text-slate-200">
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#121212]/95 backdrop-blur supports-[backdrop-filter]:bg-[#121212]/60">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-mono text-lg">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/cursos" className="text-sm font-medium text-[#4ade80] transition-colors">
              Cursos
            </Link>
            <Link href="/sobre" className="text-sm font-medium transition-colors hover:text-[#4ade80]">
              Sobre
            </Link>
            <Link href="/blog" className="text-sm font-medium transition-colors hover:text-[#4ade80]">
              Blog
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium transition-colors hover:text-[#4ade80]">
              Login
            </Link>
            <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" asChild>
              <Link href="/registro">Registrar</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="container py-8 px-4 md:px-6">
          <Link
            href="/cursos"
            className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-[#4ade80] mb-6"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            Voltar para cursos
          </Link>
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-2 py-1 text-xs font-medium text-[#4ade80]">
                    {course.level}
                  </div>
                  <div className="inline-flex items-center rounded-md bg-slate-800 px-2 py-1 text-xs font-medium text-slate-300">
                    {course.category}
                  </div>
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">{course.title}</h1>
                <p className="text-slate-400 md:text-xl">{course.description}</p>
              </div>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span className="font-medium">{course.rating}</span>
                  <span className="text-slate-400">({course.students} alunos)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-slate-400" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-slate-400" />
                  <span>{course.modules.length} módulos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-slate-400" />
                  <span>{course.modules.reduce((acc, module) => acc + module.lessons.length, 0)} lições</span>
                </div>
              </div>
              <Tabs defaultValue="conteudo" className="w-full">
                <TabsList className="w-full border-b border-slate-800 bg-transparent">
                  <TabsTrigger
                    value="conteudo"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#4ade80] data-[state=active]:text-[#4ade80] bg-transparent"
                  >
                    Conteúdo do Curso
                  </TabsTrigger>
                  <TabsTrigger
                    value="instrutor"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#4ade80] data-[state=active]:text-[#4ade80] bg-transparent"
                  >
                    Instrutor
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="conteudo" className="space-y-4 pt-4">
                  <div className="space-y-4">
                    {course.modules.map((module, index) => (
                      <div key={module.id} className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
                        <div className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {module.completed ? (
                              <CheckCircle2 className="h-5 w-5 text-[#4ade80]" />
                            ) : (
                              <div className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-700 text-xs">
                                {index + 1}
                              </div>
                            )}
                            <h3 className="font-bold">{module.title}</h3>
                          </div>
                          <span className="text-sm text-slate-400">{module.lessons.length} lições</span>
                        </div>
                        <Separator className="bg-slate-800" />
                        <div className="divide-y divide-slate-800">
                          {module.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className="flex items-center justify-between p-4 hover:bg-slate-800/50"
                            >
                              <div className="flex items-center gap-2">
                                {lesson.completed ? (
                                  <CheckCircle2 className="h-4 w-4 text-[#4ade80]" />
                                ) : (
                                  <div className="h-4 w-4 rounded-full border border-slate-700"></div>
                                )}
                                <span className={lesson.completed ? "text-[#4ade80]" : ""}>{lesson.title}</span>
                              </div>
                              <span className="text-sm text-slate-400">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="instrutor" className="pt-4">
                  <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] p-6">
                    <div className="space-y-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#4ade80]/10 text-[#4ade80]">
                        <Users className="h-6 w-6" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-bold text-xl">{course.instructor.name}</h3>
                        <p className="text-slate-400">{course.instructor.role}</p>
                        <p className="text-slate-300">{course.instructor.bio}</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold">Seu progresso</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Progresso do curso</span>
                      <span className="font-medium text-[#4ade80]">{course.progress}</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full bg-[#4ade80]" style={{ width: course.progress }}></div>
                    </div>
                  </div>
                  <Button className="w-full bg-[#4ade80] text-black hover:bg-[#4ade80]/90" size="lg" asChild>
                    <Link href="/aula/1">Continuar Aprendendo</Link>
                  </Button>
                  <p className="text-center text-sm text-slate-400">Última aula: HTML semântico</p>
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
                <div className="p-6">
                  <h3 className="font-bold mb-4">Este curso inclui:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[#4ade80]" />
                      <span>{course.duration} de conteúdo</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Code className="h-4 w-4 text-[#4ade80]" />
                      <span>Exercícios práticos</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-[#4ade80]" />
                      <span>Acesso à comunidade</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-[#4ade80]" />
                      <span>Certificado de conclusão</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="w-full border-t border-slate-800 py-6 md:py-0 mt-12">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <Link href="/" className="flex items-center gap-2 font-mono">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
          </Link>
          <p className="text-center text-sm leading-loose text-slate-400 md:text-left">
            © 2025 Kodable. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/termos" className="text-sm text-slate-400 underline underline-offset-4 hover:text-slate-300">
              Termos
            </Link>
            <Link
              href="/privacidade"
              className="text-sm text-slate-400 underline underline-offset-4 hover:text-slate-300"
            >
              Privacidade
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
