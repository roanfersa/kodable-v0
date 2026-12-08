import Link from "next/link"
import { ArrowRight, Clock, PlayCircle, Zap } from "lucide-react"

import type { ResolvedCourse } from "@/lib/catalog"
import { formatDuration } from "@/lib/recording/engine"

export function CourseCard({ course, percent }: { course: ResolvedCourse; percent?: number }) {
  const challenges = course.modules.reduce(
    (sum, module) => sum + module.lessons.reduce((total, lesson) => total + lesson.challenges, 0),
    0,
  )

  return (
    <Link
      href={`/cursos/${course.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-card transition-all hover:-translate-y-0.5 hover:border-slate-600"
    >
      <div className="relative h-28 overflow-hidden border-b border-slate-800 bg-[#0d0d0d] p-4 font-mono text-[11px] leading-relaxed">
        <div className="absolute inset-0 opacity-60 bg-grid" />
        <div className="relative" style={{ color: course.accent }}>
          {course.tags.map((tag, index) => (
            <div key={tag} className="truncate" style={{ opacity: 1 - index * 0.25 }}>
              <span className="text-slate-600">{String(index + 1).padStart(2, "0")}</span>{" "}
              <span className="text-slate-400">aprender</span>(<span>&quot;{tag}&quot;</span>)
            </div>
          ))}
        </div>
        <span
          className="absolute right-3 top-3 rounded-full px-2 py-0.5 font-sans text-[11px] font-medium"
          style={{ backgroundColor: `${course.accent}1f`, color: course.accent }}
        >
          {course.level}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-100">{course.title}</h3>
        <p className="mt-1 flex-1 text-sm text-slate-400">{course.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <PlayCircle className="h-3.5 w-3.5" /> {course.lessonCount} aulas
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {formatDuration(course.totalDuration)}
          </span>
          <span className="flex items-center gap-1">
            <Zap className="h-3.5 w-3.5" /> {challenges} desafios
          </span>
        </div>
        {percent !== undefined && percent > 0 ? (
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-slate-400">Progresso</span>
              <span className="text-brand">{percent}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-brand" style={{ width: `${percent}%` }} />
            </div>
          </div>
        ) : (
          <span className="mt-4 flex items-center gap-1 text-sm font-medium text-brand">
            Ver curso <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </div>
    </Link>
  )
}

export function coursePercent(course: ResolvedCourse, completed: Record<string, number>) {
  const ids = course.modules.flatMap((module) => module.lessons.map((lesson) => lesson.id))
  if (!ids.length) return 0
  return Math.round((ids.filter((id) => completed[id]).length / ids.length) * 100)
}
