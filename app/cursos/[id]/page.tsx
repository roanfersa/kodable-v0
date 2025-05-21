"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, BookOpen, Clock, Code, CheckCircle2, Award, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useAuth } from "@/contexts/auth-context"

export default function CoursePage({ params }: { params: { id: string } }) {
  const { isLoggedIn } = useAuth()
  const [isFollowing, setIsFollowing] = useState<Record<number, boolean>>({})
  const [showCertificateModal, setShowCertificateModal] = useState(false)
  const [isAddedToMyCourses, setIsAddedToMyCourses] = useState(false)

  // Simulando dados do curso
  const course = {
    id: Number.parseInt(params.id),
    title: "Desenvolvimento Web Frontend",
    description:
      "Aprenda HTML, CSS e JavaScript para criar interfaces modernas e responsivas. Este curso abrange desde os conceitos básicos até técnicas avançadas de desenvolvimento frontend.",
    level: "Iniciante",
    category: "Frontend",
    duration: "81.5 hrs",
    progress: "77%",
    about:
      "Este curso foi desenvolvido para iniciantes que desejam ingressar no mundo do desenvolvimento web frontend. Através de aulas práticas e desafios reais, você aprenderá a construir interfaces modernas e responsivas utilizando as tecnologias mais recentes do mercado. Ao final do curso, você será capaz de criar projetos completos e estará preparado para continuar sua jornada como desenvolvedor frontend.",
    instructors: [
      {
        id: 1,
        name: "Rafael Mendes",
        role: "Desenvolvedor Frontend Senior",
        bio: "Desenvolvedor com mais de 10 anos de experiência em desenvolvimento web. Especialista em React e ecossistema JavaScript moderno.",
        image: "/placeholder.svg?height=80&width=80",
      },
      {
        id: 2,
        name: "Juliana Santos",
        role: "UX/UI Designer",
        bio: "Designer com foco em experiência do usuário e interfaces. Trabalha com grandes empresas de tecnologia há 8 anos.",
        image: "/placeholder.svg?height=80&width=80",
      },
      {
        id: 3,
        name: "Carlos Oliveira",
        role: "Especialista em CSS",
        bio: "Autor de diversos artigos sobre CSS avançado e técnicas de layout. Palestrante em eventos de tecnologia.",
        image: "/placeholder.svg?height=80&width=80",
      },
    ],
    modules: [
      {
        id: 1,
        title: "Introdução ao HTML",
        completed: true,
        lessons: [
          {
            id: 1,
            title: "Estrutura básica de um documento HTML",
            duration: "15 min",
            completed: true,
            challenges: 2,
          },
          {
            id: 2,
            title: "Tags e elementos HTML",
            duration: "20 min",
            completed: true,
            challenges: 3,
          },
          {
            id: 3,
            title: "Formulários e inputs",
            duration: "25 min",
            completed: true,
            challenges: 2,
          },
          {
            id: 4,
            title: "HTML semântico",
            duration: "30 min",
            completed: false,
            challenges: 4,
          },
        ],
      },
      {
        id: 2,
        title: "CSS Fundamentals",
        completed: false,
        lessons: [
          {
            id: 5,
            title: "Seletores e propriedades CSS",
            duration: "20 min",
            completed: false,
            challenges: 3,
          },
          {
            id: 6,
            title: "Box model e layout",
            duration: "25 min",
            completed: false,
            challenges: 2,
          },
          {
            id: 7,
            title: "Flexbox e Grid",
            duration: "35 min",
            completed: false,
            challenges: 5,
          },
          {
            id: 8,
            title: "Responsividade e media queries",
            duration: "30 min",
            completed: false,
            challenges: 3,
          },
        ],
      },
      {
        id: 3,
        title: "JavaScript Básico",
        completed: false,
        lessons: [
          {
            id: 9,
            title: "Variáveis e tipos de dados",
            duration: "20 min",
            completed: false,
            challenges: 2,
          },
          {
            id: 10,
            title: "Funções e escopo",
            duration: "25 min",
            completed: false,
            challenges: 3,
          },
          {
            id: 11,
            title: "Manipulação do DOM",
            duration: "30 min",
            completed: false,
            challenges: 4,
          },
          {
            id: 12,
            title: "Eventos e listeners",
            duration: "25 min",
            completed: false,
            challenges: 3,
          },
        ],
      },
      {
        id: 4,
        title: "Projeto Prático",
        completed: false,
        lessons: [
          {
            id: 13,
            title: "Planejamento do projeto",
            duration: "15 min",
            completed: false,
            challenges: 1,
          },
          {
            id: 14,
            title: "Implementação da estrutura HTML",
            duration: "30 min",
            completed: false,
            challenges: 2,
          },
          {
            id: 15,
            title: "Estilização com CSS",
            duration: "35 min",
            completed: false,
            challenges: 3,
          },
          {
            id: 16,
            title: "Adicionando interatividade com JavaScript",
            duration: "40 min",
            completed: false,
            challenges: 4,
          },
        ],
      },
    ],
  }

  // Calcular o total de desafios
  const totalChallenges = course.modules.reduce(
    (total, module) => total + module.lessons.reduce((sum, lesson) => sum + lesson.challenges, 0),
    0,
  )

  // Calcular o total de aulas
  const totalLessons = course.modules.reduce((total, module) => total + module.lessons.length, 0)

  // Verificar se o curso está completo (para o certificado)
  const isCourseCompleted = course.progress === "100%"

  // Função para alternar o estado de seguir um instrutor
  const toggleFollow = (instructorId: number) => {
    setIsFollowing((prev) => ({
      ...prev,
      [instructorId]: !prev[instructorId],
    }))
  }

  // Função para adicionar aos meus cursos
  const addToMyCourses = () => {
    setIsAddedToMyCourses(true)
    // Aqui você adicionaria a lógica para salvar no contexto ou backend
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
            {isLoggedIn ? (
              <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" asChild>
                <Link href="/dashboard">Meu Dashboard</Link>
              </Button>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium transition-colors hover:text-[#4ade80]">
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
                {/* Instrutores com fotos encadeadas */}
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-3">
                    <TooltipProvider>
                      {course.instructors.map((instructor, index) => (
                        <Tooltip key={instructor.id}>
                          <TooltipTrigger asChild>
                            <Dialog>
                              <DialogTrigger asChild>
                                <div
                                  className="relative h-10 w-10 cursor-pointer overflow-hidden rounded-full border-2 border-[#121212] bg-slate-800 transition-transform hover:scale-110 hover:z-10"
                                  style={{ zIndex: course.instructors.length - index }}
                                >
                                  <img
                                    src={instructor.image || "/placeholder.svg"}
                                    alt={instructor.name}
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                              </DialogTrigger>
                              <DialogContent className="sm:max-w-md bg-[#1a1a1a] border-slate-800">
                                <DialogHeader>
                                  <DialogTitle className="text-slate-200">{instructor.name}</DialogTitle>
                                  <DialogDescription className="text-slate-400">{instructor.role}</DialogDescription>
                                </DialogHeader>
                                <div className="flex items-start gap-4 py-4">
                                  <div className="h-16 w-16 overflow-hidden rounded-full bg-slate-800">
                                    <img
                                      src={instructor.image || "/placeholder.svg"}
                                      alt={instructor.name}
                                      className="h-full w-full object-cover"
                                    />
                                  </div>
                                  <div className="flex-1">
                                    <p className="text-sm text-slate-300">{instructor.bio}</p>
                                  </div>
                                </div>
                                <DialogFooter className="flex flex-row justify-between sm:justify-between">
                                  <Button
                                    variant="outline"
                                    className="border-slate-700 text-slate-200 hover:bg-slate-800"
                                    asChild
                                  >
                                    <Link href={`/instrutores/${instructor.id}`}>Ver Perfil</Link>
                                  </Button>
                                  <Button
                                    className={
                                      isFollowing[instructor.id]
                                        ? "bg-slate-700 text-slate-200"
                                        : "bg-[#4ade80] text-black hover:bg-[#4ade80]/90"
                                    }
                                    onClick={() => toggleFollow(instructor.id)}
                                  >
                                    {isFollowing[instructor.id] ? "Seguindo" : "Seguir"}
                                  </Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          </TooltipTrigger>
                          <TooltipContent side="bottom">
                            <p>{instructor.name}</p>
                            <p className="text-xs text-slate-400">{instructor.role}</p>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </TooltipProvider>
                  </div>
                  <span className="text-sm text-slate-400">
                    {course.instructors.length > 1 ? `${course.instructors.length} instrutores` : "1 instrutor"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-slate-400" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-slate-400" />
                  <span>{totalLessons} aulas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-slate-400" />
                  <span>{totalChallenges} desafios</span>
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
                    value="sobre"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#4ade80] data-[state=active]:text-[#4ade80] bg-transparent"
                  >
                    Sobre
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
                          <span className="text-sm text-slate-400">
                            {module.lessons.length} aulas •{" "}
                            {module.lessons.reduce((sum, lesson) => sum + lesson.challenges, 0)} desafios
                          </span>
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
                              <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1 text-sm text-slate-400">
                                  <Code className="h-3.5 w-3.5" />
                                  <span>{lesson.challenges} desafios</span>
                                </div>
                                <span className="text-sm text-slate-400">{lesson.duration}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    {/* Certificado de conclusão */}
                    <div className="mt-8 rounded-lg border border-[#4ade80]/30 bg-[#4ade80]/5 p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Award className="h-6 w-6 text-[#4ade80]" />
                          <div>
                            <h3 className="font-bold text-[#4ade80]">Certificado de Conclusão</h3>
                            <p className="text-sm text-slate-300">
                              Receba seu certificado ao completar todas as aulas e desafios
                            </p>
                          </div>
                        </div>
                        <Button
                          onClick={() => setShowCertificateModal(true)}
                          className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90"
                        >
                          Ver Certificado
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="sobre" className="pt-4">
                  <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] p-6">
                    <div className="space-y-4">
                      <h3 className="font-bold text-xl">Sobre este curso</h3>
                      <p className="text-slate-300">{course.about}</p>

                      <h4 className="font-semibold text-lg mt-6">Instrutores</h4>
                      <div className="space-y-6">
                        {course.instructors.map((instructor) => (
                          <div key={instructor.id} className="flex items-start gap-4">
                            <div className="h-12 w-12 overflow-hidden rounded-full bg-slate-800">
                              <img
                                src={instructor.image || "/placeholder.svg"}
                                alt={instructor.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h5 className="font-bold">{instructor.name}</h5>
                              <p className="text-sm text-slate-400">{instructor.role}</p>
                              <p className="mt-2 text-sm text-slate-300">{instructor.bio}</p>
                            </div>
                          </div>
                        ))}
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

                  {/* Botão para adicionar aos meus cursos */}
                  <Button
                    onClick={addToMyCourses}
                    disabled={isAddedToMyCourses}
                    className="w-full mt-4 border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200"
                    variant="outline"
                  >
                    {isAddedToMyCourses ? (
                      <span>Adicionado aos Meus Cursos</span>
                    ) : (
                      <>
                        <Plus className="mr-2 h-4 w-4" />
                        <span>Adicionar aos Meus Cursos</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal do Certificado */}
      <Dialog open={showCertificateModal} onOpenChange={setShowCertificateModal}>
        <DialogContent className="sm:max-w-md bg-[#1a1a1a] border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-slate-200">Certificado de Conclusão</DialogTitle>
            <DialogDescription className="text-slate-400">
              {isCourseCompleted
                ? "Parabéns! Você completou todas as aulas e desafios deste curso."
                : "Você precisa completar todas as aulas e desafios para gerar seu certificado."}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {isCourseCompleted ? (
              <div className="text-center space-y-4">
                <div className="mx-auto w-24 h-24 flex items-center justify-center rounded-full bg-[#4ade80]/10">
                  <Award className="h-12 w-12 text-[#4ade80]" />
                </div>
                <h3 className="text-xl font-bold text-slate-200">Desenvolvimento Web Frontend</h3>
                <p className="text-slate-300">Certificado emitido para João Silva</p>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="mx-auto w-24 h-24 flex items-center justify-center rounded-full bg-slate-800/50">
                  <Award className="h-12 w-12 text-slate-500" />
                </div>
                <div className="space-y-2">
                  <p className="text-slate-300">Seu progresso atual: {course.progress}</p>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full bg-[#4ade80]" style={{ width: course.progress }}></div>
                  </div>
                </div>
                <p className="text-slate-400">Continue seu aprendizado para desbloquear o certificado.</p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              onClick={() => setShowCertificateModal(false)}
              variant="outline"
              className="border-slate-700 text-slate-200 hover:bg-slate-800"
            >
              Fechar
            </Button>
            {isCourseCompleted && (
              <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">Gerar Certificado</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
