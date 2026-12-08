"use client"

import Link from "next/link"
import { ArrowRight, BookOpenCheck, CheckCircle2, Flame, PlayCircle, RotateCcw, Zap } from "lucide-react"

import { CourseCard, coursePercent } from "@/components/course-card"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { useCatalog } from "@/lib/catalog"
import { formatTime } from "@/lib/recording/engine"
import { progressActions, useProgress } from "@/lib/storage/progress"

function relativeTime(timestamp: number) {
  const minutes = Math.round((Date.now() - timestamp) / 60000)
  if (minutes < 1) return "agora"
  if (minutes < 60) return `há ${minutes} min`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `há ${hours} h`
  return `há ${Math.round(hours / 24)} d`
}

export default function DashboardPage() {
  const { user } = useAuth()
  const catalog = useCatalog()
  const progress = useProgress()

  const completedCount = Object.keys(progress.completed).length
  const solvedCount = Object.values(progress.challenges).reduce((sum, ids) => sum + ids.length, 0)
  const totalChallenges = catalog.lessons.reduce((sum, lesson) => sum + lesson.challenges, 0)
  const activeDays = new Set(progress.activity.map((item) => new Date(item.at).toDateString())).size
  const resume = progress.lastLessonId ? catalog.lessons.find((lesson) => lesson.id === progress.lastLessonId) : undefined
  const nextLesson = catalog.lessons.find((lesson) => !progress.completed[lesson.id])
  const inProgress = catalog.courses.filter((course) => {
    const percent = coursePercent(course, progress.completed)
    return percent < 100 && course.modules.some((module) => module.lessons.some((lesson) => progress.positions[lesson.id] !== undefined))
  })

  const stats = [
    { icon: BookOpenCheck, label: "Aulas concluídas", value: `${completedCount}/${catalog.lessons.length}` },
    { icon: Zap, label: "Desafios resolvidos", value: `${solvedCount}/${totalChallenges}` },
    { icon: Flame, label: "Dias com atividade", value: String(activeDays) },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <PageHeader
        title={user ? `Olá, ${user.name.split(" ")[0]}!` : "Seu painel"}
        description={
          user
            ? "Seu progresso fica salvo neste navegador."
            : "Você está como visitante: o progresso fica salvo neste navegador. Entre para separar por conta."
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-slate-800 bg-card p-6">
          {resume || nextLesson ? (
            <>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {resume && !progress.completed[resume.id] ? "Continue de onde parou" : "Próxima aula sugerida"}
              </p>
              {(() => {
                const lesson = resume && !progress.completed[resume.id] ? resume : (nextLesson ?? resume)!
                const course = catalog.courses.find((item) => item.id === lesson.courseId)
                const position = progress.positions[lesson.id] ?? 0
                return (
                  <div className="mt-3">
                    <h2 className="text-xl font-semibold text-slate-100">{lesson.title}</h2>
                    <p className="text-sm text-slate-400">{course?.title}</p>
                    {position > 0 && !progress.completed[lesson.id] && (
                      <div className="mt-4">
                        <div className="mb-1 flex justify-between text-xs text-slate-400">
                          <span>Parou em {formatTime(position)}</span>
                          <span>{formatTime(lesson.duration)}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-brand"
                            style={{ width: `${Math.min(100, (position / lesson.duration) * 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <Button className="mt-5" asChild>
                      <Link href={`/aula/${lesson.id}`}>
                        <PlayCircle className="h-4 w-4" />
                        {position > 0 ? "Continuar aula" : "Começar aula"}
                      </Link>
                    </Button>
                  </div>
                )
              })()}
            </>
          ) : (
            <div>
              <h2 className="text-xl font-semibold text-slate-100">Você concluiu todas as aulas! 🎉</h2>
              <p className="mt-2 text-sm text-slate-400">Reveja qualquer aula para praticar de novo.</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 rounded-xl border border-slate-800 bg-card p-4 lg:flex-row lg:items-center lg:gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <stat.icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xl font-bold text-slate-50">{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-100">Cursos em andamento</h2>
          {inProgress.length ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {inProgress.map((course) => (
                <CourseCard key={course.id} course={course} percent={coursePercent(course, progress.completed)} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-800 p-8 text-center">
              <p className="text-slate-400">Nenhum curso em andamento.</p>
              <Button variant="outline" className="mt-4" asChild>
                <Link href="/cursos">
                  Explorar cursos <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-100">Atividade recente</h2>
          {progress.activity.length ? (
            <ul className="space-y-1">
              {progress.activity.slice(0, 8).map((item) => (
                <li key={`${item.kind}-${item.lessonId}-${item.label}-${item.at}`}>
                  <Link
                    href={`/aula/${item.lessonId}`}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-900"
                  >
                    {item.kind === "lesson" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                    ) : (
                      <Zap className="h-4 w-4 shrink-0 fill-yellow-400 text-yellow-400" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-slate-200">{item.label}</span>
                      <span className="text-xs text-slate-500">
                        {item.kind === "lesson" ? "Aula concluída" : "Desafio resolvido"} · {relativeTime(item.at)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-800 p-6 text-center text-sm text-slate-500">
              Conclua aulas e desafios para vê-los aqui.
            </p>
          )}
          {(completedCount > 0 || solvedCount > 0) && (
            <button
              onClick={() => {
                if (confirm("Apagar todo o progresso salvo neste navegador para esta conta?")) progressActions.reset()
              }}
              className="mt-4 flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-400"
            >
              <RotateCcw className="h-3 w-3" /> Zerar progresso
            </button>
          )}
        </section>
      </div>
    </div>
  )
}
