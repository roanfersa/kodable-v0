"use client"

import Link from "next/link"
import { ArrowRight, Clapperboard, Clock, FileVideo, Rocket, Zap } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { RecordingList } from "@/components/studio/recording-list"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { useCatalog, useRecordings } from "@/lib/catalog"
import { formatDuration, normalizeCuts, virtualDuration } from "@/lib/recording/engine"

const howItWorks = [
  { title: "Grave", text: "Digite e explique. Cada tecla vira um evento sincronizado com o áudio." },
  { title: "Edite", text: "Corte trechos, posicione desafios com verificações e escreva legendas." },
  { title: "Publique", text: "Escolha curso e módulo. A aula entra no catálogo na hora." },
]

export default function InstructorDashboardPage() {
  const { user } = useAuth()
  const recordings = useRecordings() ?? []
  const catalog = useCatalog()
  const published = recordings.filter((recording) => recording.status === "published")
  const drafts = recordings.filter((recording) => recording.status === "draft")
  const totalTime = published.reduce(
    (sum, recording) => sum + virtualDuration(recording.duration, normalizeCuts(recording.cuts, recording.duration)),
    0,
  )

  const stats = [
    { icon: Rocket, label: "Aulas publicadas", value: String(published.length) },
    { icon: FileVideo, label: "Rascunhos", value: String(drafts.length) },
    { icon: Zap, label: "Desafios criados", value: String(recordings.reduce((sum, r) => sum + r.challenges.length, 0)) },
    { icon: Clock, label: "Conteúdo publicado", value: published.length ? formatDuration(totalTime) : "—" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <PageHeader
        title={`Olá, ${user?.name.split(" ")[0] ?? "instrutor"}`}
        description="Grave aulas interativas e acompanhe o que você já publicou."
        actions={
          <Button asChild>
            <Link href="/gravador">
              <Clapperboard className="h-4 w-4" />
              Gravar nova aula
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-800 bg-card p-5">
            <stat.icon className="h-5 w-5 text-brand" />
            <p className="mt-3 text-2xl font-bold text-slate-50">{stat.value}</p>
            <p className="text-sm text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">Gravações recentes</h2>
            <Link href="/instructor/aulas" className="text-sm text-brand hover:underline">
              Ver todas
            </Link>
          </div>
          {recordings.length ? (
            <RecordingList recordings={recordings.slice(0, 5)} />
          ) : (
            <div className="rounded-xl border border-dashed border-slate-800 p-8">
              <h3 className="font-semibold text-slate-100">Grave sua primeira aula</h3>
              <ol className="mt-4 space-y-3">
                {howItWorks.map((step, index) => (
                  <li key={step.title} className="flex gap-3 text-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-semibold text-brand">
                      {index + 1}
                    </span>
                    <span>
                      <span className="font-medium text-slate-200">{step.title}.</span>{" "}
                      <span className="text-slate-400">{step.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <Button className="mt-6" asChild>
                <Link href="/gravador">
                  Começar <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-100">Cursos da plataforma</h2>
          <ul className="space-y-3">
            {catalog.courses.map((course) => {
              const mine = published.filter((recording) => recording.courseId === course.id).length
              return (
                <li key={course.id}>
                  <Link
                    href={`/cursos/${course.id}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-card p-4 hover:border-slate-600"
                  >
                    <span className="h-10 w-1.5 rounded-full" style={{ backgroundColor: course.accent }} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-slate-100">{course.title}</span>
                      <span className="text-xs text-slate-400">
                        {course.lessonCount} aulas{mine ? ` · ${mine} suas` : ""}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-500" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}
