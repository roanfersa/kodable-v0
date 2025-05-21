import Link from "next/link"
import { ArrowRight, Search, Filter, Star, Clock, BookOpen } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Header } from "@/components/header"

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
      progress: "0%",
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
      progress: "0%",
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
  ]

  return (
    <>
      <Header />
      <div className="container py-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-200">Cursos</h1>
          <p className="text-slate-400">Explore nossos cursos e comece sua jornada na programação.</p>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              type="search"
              placeholder="Buscar cursos..."
              className="w-full pl-8 bg-[#1a1a1a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80]"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-400" />
            <span className="text-sm text-slate-400">Filtros:</span>
          </div>
        </div>

        <Tabs defaultValue="Todos" className="w-full mb-6">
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
          </TabsContent>
          {categories.slice(1).map((category) => (
            <TabsContent key={category} value={category} className="mt-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {courses
                  .filter((course) => course.category === category)
                  .map((course) => (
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
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </>
  )
}
