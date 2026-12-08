"use client"

import Link from "next/link"
import { ArrowRight, Clapperboard, MousePointer2, PauseCircle, PenLine, Play, Zap } from "lucide-react"

import { CourseCard, coursePercent } from "@/components/course-card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { useCatalog } from "@/lib/catalog"
import { formatTime } from "@/lib/recording/engine"
import { useProgress } from "@/lib/storage/progress"

const FIRST_LESSON = "html-primeira-pagina"

const features = [
  {
    icon: Play,
    title: "Assista o código ser escrito",
    text: "Nada de vídeo: a aula é o próprio editor. Você vê cada tecla do instrutor, com legendas e o resultado ao vivo.",
  },
  {
    icon: PauseCircle,
    title: "Pause e coloque a mão no código",
    text: "A qualquer momento, pause, edite o código do instrutor e execute. Dar play de novo volta para a aula.",
  },
  {
    icon: Zap,
    title: "Desafios verificados na hora",
    text: "A aula para sozinha nos desafios. Escreva a solução e o botão Verificar confere seu HTML, CSS e JS.",
  },
  {
    icon: Clapperboard,
    title: "Instrutores gravam no navegador",
    text: "Um estúdio que grava as teclas e a voz, com timeline para cortar trechos, legendar e marcar desafios.",
  },
]

export default function HomePage() {
  const { user } = useAuth()
  const catalog = useCatalog()
  const progress = useProgress()
  const resume = progress.lastLessonId ? catalog.lessons.find((lesson) => lesson.id === progress.lastLessonId) : undefined

  return (
    <div className="pb-16">
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
              <MousePointer2 className="h-3.5 w-3.5" />
              Screencasts interativos
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-50 md:text-5xl text-balance">
              Aprenda programação <span className="text-brand">editando o código</span> da aula.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Na Kodable a aula não é um vídeo: é o editor do instrutor, gravado tecla por tecla. Pause quando quiser, mude o
              código, execute e resolva desafios sem sair da aula.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {user && resume ? (
                <Button size="lg" asChild>
                  <Link href={`/aula/${resume.id}`}>
                    Continuar: {resume.title}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <Button size="lg" asChild>
                  <Link href={`/aula/${FIRST_LESSON}`}>
                    Experimentar uma aula agora
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              )}
              <Button size="lg" variant="outline" asChild>
                <Link href="/cursos">Ver cursos</Link>
              </Button>
            </div>
            {!user && (
              <p className="mt-4 text-sm text-slate-500">
                Sem cadastro. Quer gravar uma aula?{" "}
                <Link href="/login?perfil=instrutor" className="text-slate-300 underline underline-offset-4 hover:text-brand">
                  Entre como instrutor (demo)
                </Link>
                .
              </p>
            )}
          </div>

          <HeroMockup />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl border border-slate-800 bg-card p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <feature.icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-semibold text-slate-100">{feature.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-50">Cursos</h2>
            <p className="mt-1 text-slate-400">Todas as aulas são interativas e têm desafios.</p>
          </div>
          <Link href="/cursos" className="text-sm text-brand hover:underline">
            Ver todos
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {catalog.courses.map((course) => (
            <CourseCard key={course.id} course={course} percent={coursePercent(course, progress.completed)} />
          ))}
        </div>
      </section>
    </div>
  )
}

/** Ilustração estática do player: editor, legenda e desafio. */
function HeroMockup() {
  return (
    <div className="relative hidden lg:block" aria-hidden>
      <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#0d0d0d] shadow-2xl shadow-brand/5">
        <div className="flex items-center gap-1.5 border-b border-slate-800 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          <span className="ml-3 font-mono text-xs text-slate-500">index.html</span>
        </div>
        <pre className="px-4 py-4 font-mono text-[13px] leading-6 text-slate-300">
          <span className="text-slate-600">1 </span>
          <span className="text-sky-300">&lt;body&gt;</span>
          {"\n"}
          <span className="text-slate-600">2 </span>
          {"  "}
          <span className="text-sky-300">&lt;h1&gt;</span>Olá, mundo!<span className="text-sky-300">&lt;/h1&gt;</span>
          {"\n"}
          <span className="text-slate-600">3 </span>
          {"  "}
          <span className="text-sky-300">&lt;p&gt;</span>Estou aprendendo HTML
          <span className="ml-px inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-brand" />
          {"\n"}
          <span className="text-slate-600">4 </span>
          <span className="text-sky-300">&lt;/body&gt;</span>
        </pre>
        <div className="flex justify-center px-6 pb-5">
          <span className="rounded-lg bg-black/80 px-4 py-2 text-sm text-slate-100">Agora um parágrafo, com a tag &lt;p&gt;.</span>
        </div>
        <div className="flex items-center gap-3 border-t border-slate-800 px-3 py-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-black">
            <Play className="h-3.5 w-3.5 fill-current" />
          </span>
          <span className="font-mono text-xs text-slate-400">{formatTime(21000)} / 0:56</span>
          <div className="relative h-1.5 flex-1 rounded-full bg-slate-800">
            <div className="h-full w-[38%] rounded-full bg-brand" />
            <span className="absolute left-[47%] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#0d0d0d] bg-yellow-400" />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-6 -left-6 w-64 rounded-xl border border-yellow-400/40 bg-[#141414] p-4 shadow-2xl">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-yellow-300">
          <Zap className="h-3.5 w-3.5 fill-current" /> Desafio
        </p>
        <p className="mt-2 text-sm font-medium text-slate-100">Adicione um subtítulo</p>
        <p className="mt-1 text-xs text-slate-400">Crie um &lt;h2&gt; com o texto “Sobre mim”.</p>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-brand">
          <PenLine className="h-3.5 w-3.5" /> Editando sua cópia do código…
        </p>
      </div>
    </div>
  )
}
