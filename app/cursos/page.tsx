import Link from "next/link"
import { ArrowRight, Search, Code, Filter } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CoursesPage() {
  const categories = ["Todos", "Frontend", "Backend", "Mobile", "IA", "Blockchain", "DevOps"]

  const courses = [
    {
      id: 1,
      title: "Desenvolvimento Web Frontend",
      description: "Aprenda HTML, CSS e JavaScript para criar interfaces modernas e responsivas.",
      level: "Iniciante",
      category: "Frontend",
      rating: 4.8,
      students: 1245,
      duration: "81.5 hrs",
      progress: "77%",
    },
    {
      id: 2,
      title: "Backend com Node.js",
      description: "Desenvolva APIs robustas e escaláveis utilizando Node.js e Express.",
      level: "Intermediário",
      category: "Backend",
      rating: 4.7,
      students: 987,
      duration: "75 hrs",
      progress: "95%",
    },
    {
      id: 3,
      title: "React Avançado",
      description: "Domine os conceitos avançados do React e crie aplicações complexas.",
      level: "Avançado",
      category: "Frontend",
      rating: 4.9,
      students: 756,
      duration: "62 hrs",
      progress: "100%",
    },
    {
      id: 4,
      title: "Desenvolvimento Mobile com React Native",
      description: "Crie aplicativos móveis para iOS e Android com React Native.",
      level: "Intermediário",
      category: "Mobile",
      rating: 4.6,
      students: 823,
      duration: "58 hrs",
      progress: "0%",
    },
    {
      id: 5,
      title: "Inteligência Artificial com Python",
      description: "Aprenda os fundamentos de IA e Machine Learning com Python.",
      level: "Avançado",
      category: "IA",
      rating: 4.8,
      students: 612,
      duration: "92 hrs",
      progress: "0%",
    },
    {
      id: 6,
      title: "DevOps e CI/CD",
      description: "Implemente práticas de DevOps e pipelines de CI/CD em seus projetos.",
      level: "Avançado",
      category: "DevOps",
      rating: 4.7,
      students: 543,
      duration: "68 hrs",
      progress: "0%",
    },
    {
      id: 7,
      title: "Blockchain e Smart Contracts",
      description: "Desenvolva aplicações descentralizadas com Ethereum e Solidity.",
      level: "Avançado",
      category: "Blockchain",
      rating: 4.5,
      students: 421,
      duration: "85 hrs",
      progress: "0%",
    },
    {
      id: 8,
      title: "JavaScript Moderno",
      description: "Domine as funcionalidades modernas do JavaScript (ES6+).",
      level: "Intermediário",
      category: "Frontend",
      rating: 4.9,
      students: 1032,
      duration: "45 hrs",
      progress: "0%",
    },
    {
      id: 9,
      title: "Python para Iniciantes",
      description: "Aprenda os fundamentos da programação com Python.",
      level: "Iniciante",
      category: "Backend",
      rating: 4.8,
      students: 1567,
      duration: "38 hrs",
      progress: "0%",
    },
  ]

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
        <section className="w-full py-12">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-start gap-4">
              <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-3 py-1 text-sm font-medium text-[#4ade80]">
                Trilhas de Aprendizado
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Cursos</h1>
              <p className="max-w-[700px] text-slate-400 md:text-xl">
                Explore nossos cursos e comece sua jornada na programação.
              </p>
              <div className="w-full max-w-md relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                <Input
                  type="search"
                  placeholder="Buscar cursos..."
                  className="w-full pl-8 bg-[#1a1a1a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80]"
                />
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Filter className="h-4 w-4 text-slate-400" />
                <span className="text-sm text-slate-400">Filtros:</span>
              </div>
              <Tabs defaultValue="Todos" className="w-full">
                <TabsList className="w-full max-w-md h-auto flex flex-wrap justify-start gap-2 bg-transparent">
                  {categories.map((category) => (
                    <TabsTrigger
                      key={category}
                      value={category}
                      className="rounded-md border border-slate-800 bg-[#1a1a1a] text-slate-400 data-[state=active]:bg-[#4ade80]/10 data-[state=active]:text-[#4ade80] data-[state=active]:border-[#4ade80]/30"
                    >
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <TabsContent value="Todos" className="mt-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {courses.map((course) => (
                      <div
                        key={course.id}
                        className="group relative overflow-hidden rounded-lg border border-slate-800 bg-[#1a1a1a] transition-all hover:border-slate-700"
                      >
                        <div className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-2 py-1 text-xs font-medium text-[#4ade80]">
                              {course.level}
                            </div>
                            <div className="text-xs text-slate-400">{course.duration}</div>
                          </div>
                          <h3 className="mt-4 font-bold">{course.title}</h3>
                          <p className="mt-2 line-clamp-2 text-sm text-slate-400">{course.description}</p>
                          <div className="mt-4">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-400">Progresso</span>
                              <span className="text-[#4ade80]">{course.progress}</span>
                            </div>
                            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                              <div className="h-full bg-[#4ade80]" style={{ width: course.progress }}></div>
                            </div>
                          </div>
                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <span className="text-sm font-medium">{course.rating}</span>
                              <span className="text-sm text-slate-400">({course.students} alunos)</span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            className="mt-4 w-full justify-center border border-slate-800 text-[#4ade80] hover:bg-slate-800 hover:text-[#4ade80]"
                            asChild
                          >
                            <Link href={`/cursos/${course.id}`}>
                              Ver Curso <ArrowRight className="ml-1 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                {categories.slice(1).map((category) => (
                  <TabsContent key={category} value={category} className="mt-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {courses
                        .filter((course) => course.category === category)
                        .map((course) => (
                          <div
                            key={course.id}
                            className="group relative overflow-hidden rounded-lg border border-slate-800 bg-[#1a1a1a] transition-all hover:border-slate-700"
                          >
                            <div className="p-6">
                              <div className="flex items-center justify-between">
                                <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-2 py-1 text-xs font-medium text-[#4ade80]">
                                  {course.level}
                                </div>
                                <div className="text-xs text-slate-400">{course.duration}</div>
                              </div>
                              <h3 className="mt-4 font-bold">{course.title}</h3>
                              <p className="mt-2 line-clamp-2 text-sm text-slate-400">{course.description}</p>
                              <div className="mt-4">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-slate-400">Progresso</span>
                                  <span className="text-[#4ade80]">{course.progress}</span>
                                </div>
                                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                                  <div className="h-full bg-[#4ade80]" style={{ width: course.progress }}></div>
                                </div>
                              </div>
                              <div className="mt-4 flex items-center justify-between">
                                <div className="flex items-center gap-1">
                                  <span className="text-sm font-medium">{course.rating}</span>
                                  <span className="text-sm text-slate-400">({course.students} alunos)</span>
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                className="mt-4 w-full justify-center border border-slate-800 text-[#4ade80] hover:bg-slate-800 hover:text-[#4ade80]"
                                asChild
                              >
                                <Link href={`/cursos/${course.id}`}>
                                  Ver Curso <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full border-t border-slate-800 py-6 md:py-0">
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
