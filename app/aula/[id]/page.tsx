"use client"

import { Suspense, useCallback, useRef } from "react"
import Link from "next/link"
import { useParams, useSearchParams } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Trophy } from "lucide-react"

import { Logo } from "@/components/brand/logo"
import { LessonPlayer } from "@/components/player/lesson-player"
import { Button } from "@/components/ui/button"
import { locateLesson, useCatalog, useLesson } from "@/lib/catalog"
import { progressActions, useProgress } from "@/lib/storage/progress"

export default function LessonPage() {
  return (
    <Suspense>
      <LessonView />
    </Suspense>
  )
}

function LessonView() {
  const { id } = useParams<{ id: string }>()
  // `?t=90` abre a aula direto nesse segundo (útil para compartilhar um trecho).
  const linkedTime = Number(useSearchParams().get("t")) * 1000 || 0
  const lesson = useLesson(id)
  const catalog = useCatalog()
  const progress = useProgress()
  const lastSaved = useRef(0)

  const location = locateLesson(catalog.courses, id)
  const recording = lesson.lesson?.recording
  const title = recording?.title ?? ""

  const onTimeChange = useCallback(
    (t: number) => {
      if (Math.abs(t - lastSaved.current) < 3000) return
      lastSaved.current = t
      progressActions.savePosition(id, t)
    },
    [id],
  )
  const onComplete = useCallback(() => progressActions.completeLesson(id, title), [id, title])

  if (lesson.status === "loading") {
    return (
      <div className="flex h-screen w-full items-center justify-center text-slate-400">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Carregando aula…
      </div>
    )
  }

  if (lesson.status === "missing" || !recording) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-2xl font-bold">Aula não encontrada</h1>
        <p className="max-w-md text-slate-400">
          Ela pode ter sido removida, ou foi gravada em outro navegador (as aulas de instrutores ficam salvas localmente).
        </p>
        <Button asChild>
          <Link href="/cursos">Ver cursos</Link>
        </Button>
      </div>
    )
  }

  const saved = progress.positions[id] ?? 0
  const initialTime =
    linkedTime > 0
      ? Math.min(linkedTime, recording.duration)
      : !progress.completed[id] && saved < recording.duration - 3000
        ? saved
        : 0
  const backHref = location ? `/cursos/${location.course.id}` : "/cursos"

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background">
      <LessonPlayer
        recording={recording}
        audio={lesson.lesson?.audio ?? null}
        initialTime={initialTime}
        solvedChallenges={progress.challenges[id] ?? []}
        onTimeChange={onTimeChange}
        onChallengeSolved={(challenge) => progressActions.solveChallenge(id, challenge.id, challenge.title)}
        onComplete={onComplete}
        headerStart={
          <>
            <Link
              href={backHref}
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              aria-label="Voltar ao curso"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link href="/" className="hidden md:block" aria-label="Página inicial">
              <Logo compact />
            </Link>
            <div className="flex min-w-0 items-center gap-1.5 text-sm">
              {location && (
                <>
                  <Link href={backHref} className="hidden truncate text-slate-400 hover:text-slate-200 lg:inline">
                    {location.course.title}
                  </Link>
                  <span className="hidden text-slate-600 lg:inline">/</span>
                </>
              )}
              <span className="truncate font-medium text-slate-100">{recording.title}</span>
              {progress.completed[id] && <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" aria-label="Concluída" />}
            </div>
          </>
        }
        headerEnd={
          location && (
            <span className="hidden shrink-0 text-xs text-slate-500 sm:inline">
              Aula {location.position} de {location.total}
            </span>
          )
        }
        endScreen={
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#141414] p-8 text-center shadow-2xl">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/15">
                <Trophy className="h-7 w-7 text-brand" />
              </div>
              <h2 className="text-xl font-bold">Aula concluída!</h2>
              <p className="mt-2 text-sm text-slate-400">
                Você resolveu {(progress.challenges[id] ?? []).length} de {recording.challenges.length} desafios desta aula.
              </p>
              <div className="mt-6 flex flex-col gap-2">
                {location?.next ? (
                  <Button asChild size="lg">
                    <Link href={`/aula/${location.next.id}`}>
                      Próxima aula: {location.next.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                ) : (
                  <p className="mb-2 text-sm text-brand">Você chegou ao fim deste curso. 🎉</p>
                )}
                <Button asChild variant="outline">
                  <Link href={backHref}>Voltar ao curso</Link>
                </Button>
              </div>
            </div>
          </div>
        }
      />
    </div>
  )
}
