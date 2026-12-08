"use client"

import { useState } from "react"
import { Search } from "lucide-react"

import { CourseCard, coursePercent } from "@/components/course-card"
import { PageHeader } from "@/components/page-header"
import { Input } from "@/components/ui/input"
import { useCatalog } from "@/lib/catalog"
import { useProgress } from "@/lib/storage/progress"
import { cn } from "@/lib/utils"

const LEVELS = ["Todos", "Iniciante", "Intermediário", "Avançado"] as const

export default function CoursesPage() {
  const catalog = useCatalog()
  const progress = useProgress()
  const [query, setQuery] = useState("")
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("Todos")

  const normalized = query.trim().toLowerCase()
  const filtered = catalog.courses.filter((course) => {
    if (level !== "Todos" && course.level !== level) return false
    if (!normalized) return true
    const haystack = [
      course.title,
      course.tagline,
      ...course.tags,
      ...course.modules.flatMap((module) => module.lessons.map((lesson) => lesson.title)),
    ]
      .join(" ")
      .toLowerCase()
    return haystack.includes(normalized)
  })

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <PageHeader title="Cursos" description="Escolha um curso e comece pela primeira aula — não precisa de cadastro." />

      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por curso, aula ou tecnologia"
            className="pl-9"
            aria-label="Buscar cursos"
          />
        </div>
        <div className="flex gap-1 rounded-lg border border-slate-800 p-1">
          {LEVELS.map((item) => (
            <button
              key={item}
              onClick={() => setLevel(item)}
              aria-pressed={level === item}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition-colors",
                level === item ? "bg-slate-800 text-slate-100" : "text-slate-400 hover:text-slate-200",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-800 p-10 text-center text-slate-400">
          Nenhum curso encontrado para essa busca.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} percent={coursePercent(course, progress.completed)} />
          ))}
        </div>
      )}
    </div>
  )
}
