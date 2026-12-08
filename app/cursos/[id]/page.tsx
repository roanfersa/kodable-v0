"use client"

import Link from "next/link"
import { notFound, useParams } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, PlayCircle, Sparkles, Zap } from "lucide-react"

import { coursePercent } from "@/components/course-card"
import { ProgressRing } from "@/components/progress-ring"
import { Button } from "@/components/ui/button"
import { useCatalog } from "@/lib/catalog"
import { formatDuration, formatTime } from "@/lib/recording/engine"
import { useProgress } from "@/lib/storage/progress"
import { cn } from "@/lib/utils"

export default function CoursePage() {
  const { id } = useParams<{ id: string }>()
  const catalog = useCatalog()
  const progress = useProgress()
  const course = catalog.courses.find((item) => item.id === id)
  if (!course) notFound()

  const lessons = course.modules.flatMap((module) => module.lessons)
  const percent = coursePercent(course, progress.completed)
  const nextLesson = lessons.find((lesson) => !progress.completed[lesson.id]) ?? lessons[0]
  const started = lessons.some((lesson) => progress.completed[lesson.id] || progress.positions[lesson.id])
  const challenges = lessons.reduce((sum, lesson) => sum + lesson.challenges, 0)
  const solved = lessons.reduce((sum, lesson) => sum + (progress.challenges[lesson.id]?.length ?? 0), 0)

  return (
    <div className="pb-16">
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: `${course.accent}22` }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-10 md:px-8">
          <Link href="/cursos" className="mb-6 inline-flex items-center gap-1 text-sm text-slate-400 hover:text-slate-200">
            <ArrowLeft className="h-4 w-4" /> Cursos
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full px-2.5 py-1 font-medium" style={{ backgroundColor: `${course.accent}1f`, color: course.accent }}>
              {course.level}
            </span>
            {course.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-700 px-2.5 py-1 text-slate-300">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-50 md:text-4xl">{course.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-300">{course.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <PlayCircle className="h-4 w-4" /> {course.lessonCount} aulas interativas
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {formatDuration(course.totalDuration)}
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="h-4 w-4" /> {challenges} desafios
            </span>
          </div>
          {nextLesson && (
            <Button size="lg" className="mt-8" asChild>
              <Link href={`/aula/${nextLesson.id}`}>
                {percent === 100 ? "Rever o curso" : started ? "Continuar" : "Começar curso"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:px-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-8">
          {course.modules.map((module, moduleIndex) => (
            <section key={module.id}>
              <div className="mb-3">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Módulo {moduleIndex + 1}</p>
                <h2 className="text-xl font-semibold text-slate-100">{module.title}</h2>
                {module.description && <p className="text-sm text-slate-400">{module.description}</p>}
              </div>
              <ol className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800 bg-card">
                {module.lessons.map((lesson) => {
                  const done = !!progress.completed[lesson.id]
                  const solvedHere = progress.challenges[lesson.id]?.length ?? 0
                  return (
                    <li key={lesson.id}>
                      <Link
                        href={`/aula/${lesson.id}`}
                        className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-slate-900"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" aria-label="Concluída" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-slate-600" aria-label="Não concluída" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="flex items-center gap-2 font-medium text-slate-100">
                            <span className="truncate">{lesson.title}</span>
                            {lesson.source === "instructor" && (
                              <span className="flex shrink-0 items-center gap-1 rounded-full bg-sky-500/10 px-2 py-0.5 text-[10px] font-medium text-sky-300">
                                <Sparkles className="h-3 w-3" /> Nova
                              </span>
                            )}
                          </p>
                          <p className="truncate text-sm text-slate-400">{lesson.description || `Por ${lesson.author}`}</p>
                        </div>
                        <div className="hidden shrink-0 items-center gap-4 text-xs text-slate-500 sm:flex">
                          {lesson.challenges > 0 && (
                            <span className={cn("flex items-center gap-1", solvedHere === lesson.challenges && "text-brand")}>
                              <Zap className="h-3.5 w-3.5" /> {solvedHere}/{lesson.challenges}
                            </span>
                          )}
                          <span className="font-mono">{formatTime(lesson.duration)}</span>
                        </div>
                        <PlayCircle className="h-5 w-5 shrink-0 text-slate-600 transition-colors group-hover:text-brand" />
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border border-slate-800 bg-card p-5">
            <h2 className="font-semibold text-slate-100">Seu progresso</h2>
            <div className="mt-4 flex items-center gap-4">
              <ProgressRing value={percent} size={56} />
              <div className="text-sm">
                <p className="text-2xl font-bold text-slate-50">{percent}%</p>
                <p className="text-slate-400">
                  {lessons.filter((lesson) => progress.completed[lesson.id]).length} de {lessons.length} aulas ·{" "}
                  {solved} desafios
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-card p-5">
            <h2 className="font-semibold text-slate-100">Instrutor</h2>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 font-semibold text-slate-200">
                {course.instructor.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <div>
                <p className="font-medium text-slate-100">{course.instructor.name}</p>
                <p className="text-sm text-slate-400">{course.instructor.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{course.instructor.bio}</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
