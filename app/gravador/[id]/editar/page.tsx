"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Captions, Check, ExternalLink, Loader2, Plus, Rocket, Scissors, Trash2, Undo2, Video, Zap } from "lucide-react"
import { toast } from "sonner"

import { LessonPlayer, type PlayerController } from "@/components/player/lesson-player"
import { ChallengeEditor } from "@/components/studio/challenge-editor"
import { Timeline } from "@/components/studio/timeline"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { createId, formatTime, normalizeCuts, virtualDuration } from "@/lib/recording/engine"
import { courses, getCourse } from "@/lib/seed/courses"
import { getAudio, getRecording, saveRecording } from "@/lib/storage/recordings"
import type { Caption, Challenge, Recording } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function EditRecordingPage() {
  const { id } = useParams<{ id: string }>()
  const [recording, setRecording] = useState<Recording | null | undefined>(undefined)
  const [audio, setAudio] = useState<Blob | null>(null)
  const [time, setTime] = useState(0)
  const [tab, setTab] = useState("detalhes")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [saveState, setSaveState] = useState<"saved" | "saving">("saved")
  const [publishOpen, setPublishOpen] = useState(false)
  const player = useRef<PlayerController>(null)
  const firstLoad = useRef(true)

  useEffect(() => {
    ;(async () => {
      const found = await getRecording(id)
      if (found?.hasAudio) setAudio((await getAudio(id)) ?? null)
      setRecording(found ?? null)
    })()
  }, [id])

  // Salvamento automático (com um pequeno atraso para agrupar digitação).
  useEffect(() => {
    if (!recording) return
    if (firstLoad.current) {
      firstLoad.current = false
      return
    }
    setSaveState("saving")
    const timeout = setTimeout(() => saveRecording(recording).then(() => setSaveState("saved")), 600)
    return () => clearTimeout(timeout)
  }, [recording])

  const update = useCallback((patch: Partial<Recording>) => {
    setRecording((current) => (current ? { ...current, ...patch } : current))
  }, [])

  const onTimeChange = useCallback((t: number) => setTime(t), [])
  const seek = useCallback((t: number) => {
    player.current?.pause()
    player.current?.seek(t)
  }, [])

  const cuts = useMemo(() => (recording ? normalizeCuts(recording.cuts, recording.duration) : []), [recording])

  if (recording === undefined) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-400">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Carregando gravação…
      </div>
    )
  }
  if (recording === null) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <p className="text-slate-300">Gravação não encontrada.</p>
        <Button asChild>
          <Link href="/instructor/aulas">Minhas aulas</Link>
        </Button>
      </div>
    )
  }

  if (recording.duration === 0) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
        <Video className="h-10 w-10 text-slate-600" />
        <p className="text-slate-300">Esta aula ainda não foi gravada.</p>
        <Button asChild>
          <Link href={`/gravador/${recording.id}`}>Abrir estúdio de gravação</Link>
        </Button>
      </div>
    )
  }

  const sortedChallenges = [...recording.challenges].sort((a, b) => a.t - b.t)
  const sortedCaptions = [...recording.captions].sort((a, b) => a.t - b.t)
  const selectedChallenge = recording.challenges.find((challenge) => challenge.id === selectedId)
  const finalDuration = virtualDuration(recording.duration, cuts)

  const upsertChallenge = (challenge: Challenge) =>
    update({ challenges: recording.challenges.map((item) => (item.id === challenge.id ? challenge : item)) })

  const addChallenge = () => {
    const challenge: Challenge = {
      id: createId("desafio"),
      t: Math.round(time),
      title: `Desafio ${recording.challenges.length + 1}`,
      description: "",
      checks: [],
    }
    update({ challenges: [...recording.challenges, challenge] })
    setSelectedId(challenge.id)
    setTab("desafios")
  }

  const addCaption = () => {
    const caption: Caption = { id: createId("legenda"), t: Math.round(time), duration: 4000, text: "" }
    update({ captions: [...recording.captions, caption] })
    setSelectedId(caption.id)
    setTab("legendas")
  }

  const updateCaption = (caption: Caption) =>
    update({ captions: recording.captions.map((item) => (item.id === caption.id ? caption : item)) })

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-slate-800 bg-[#0a0a0a] px-3">
        <Link
          href="/instructor/aulas"
          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          aria-label="Voltar para minhas aulas"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="min-w-0">
          <p className="flex items-center gap-2 truncate text-sm font-medium text-slate-100">
            {recording.title}
            <Badge variant={recording.status === "published" ? "default" : "secondary"} className="text-[10px]">
              {recording.status === "published" ? "Publicada" : "Rascunho"}
            </Badge>
          </p>
          <p className="text-xs text-slate-500">
            {formatTime(finalDuration)} de aula · {recording.challenges.length} desafios · {recording.captions.length} legendas
            {recording.hasAudio ? " · com áudio" : " · sem áudio"}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1 text-xs text-slate-500 md:flex">
            {saveState === "saving" ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />}
            {saveState === "saving" ? "Salvando…" : "Salvo"}
          </span>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/gravador/${recording.id}`}>
              <Video className="h-4 w-4" />
              <span className="hidden md:inline">Regravar</span>
            </Link>
          </Button>
          {recording.status === "published" ? (
            <Button size="sm" variant="outline" asChild>
              <Link href={`/aula/${recording.id}`} target="_blank">
                <ExternalLink className="h-4 w-4" />
                Ver como aluno
              </Link>
            </Button>
          ) : null}
          <Button size="sm" onClick={() => setPublishOpen(true)}>
            <Rocket className="h-4 w-4" />
            {recording.status === "published" ? "Publicação" : "Publicar"}
          </Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="min-h-0 flex-1">
            <LessonPlayer
              ref={player}
              recording={recording}
              audio={audio}
              onTimeChange={onTimeChange}
              layoutId="editor-preview"
              headerStart={
                <span className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-medium uppercase tracking-wide">Prévia</span>
                  É exatamente o que o aluno verá (com cortes, legendas e desafios).
                </span>
              }
            />
          </div>
          <Timeline
            recording={recording}
            time={time}
            onSeek={seek}
            onCut={(start, end) => {
              update({ cuts: [...recording.cuts, { id: createId("corte"), start, end }] })
              toast.success(`Trecho de ${formatTime(end - start)} cortado`, {
                description: "O código continua consistente: a aula só pula esse intervalo.",
              })
            }}
            onRemoveCut={(cutId) => update({ cuts: recording.cuts.filter((cut) => cut.id !== cutId) })}
            selectedId={selectedId}
            onSelect={(kind, itemId) => {
              setSelectedId(itemId)
              setTab(kind === "challenge" ? "desafios" : "legendas")
            }}
          />
        </div>

        <aside className="scrollbar-thin hidden w-[360px] shrink-0 overflow-y-auto border-l border-slate-800 bg-[#0d0d0d] lg:block">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="sticky top-0 z-10 grid h-11 w-full grid-cols-4 rounded-none border-b border-slate-800 bg-[#0d0d0d]">
              <TabsTrigger value="detalhes" className="text-xs">Detalhes</TabsTrigger>
              <TabsTrigger value="desafios" className="text-xs">Desafios</TabsTrigger>
              <TabsTrigger value="legendas" className="text-xs">Legendas</TabsTrigger>
              <TabsTrigger value="cortes" className="text-xs">Cortes</TabsTrigger>
            </TabsList>

            <TabsContent value="detalhes" className="space-y-4 p-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Título</Label>
                <Input id="title" value={recording.title} onChange={(event) => update({ title: event.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  rows={4}
                  value={recording.description}
                  onChange={(event) => update({ description: event.target.value })}
                />
              </div>
              <dl className="grid grid-cols-2 gap-3 rounded-lg border border-slate-800 p-3 text-sm">
                <Stat label="Gravação" value={formatTime(recording.duration)} />
                <Stat label="Após cortes" value={formatTime(finalDuration)} />
                <Stat label="Eventos" value={String(recording.events.length)} />
                <Stat label="Arquivos" value={String(Object.keys(recording.initialFiles).length)} />
              </dl>
              <p className="text-xs leading-relaxed text-slate-500">
                Dica: use a timeline abaixo da prévia para posicionar a cabeça de reprodução e então adicione desafios e
                legendas naquele instante.
              </p>
            </TabsContent>

            <TabsContent value="desafios" className="space-y-3 p-4">
              <Button size="sm" variant="outline" className="w-full" onClick={addChallenge}>
                <Plus className="h-3.5 w-3.5" />
                Novo desafio em {formatTime(time)}
              </Button>
              {sortedChallenges.length === 0 && <Empty text="Nenhum desafio. Eles pausam a aula para o aluno praticar." />}
              {sortedChallenges.map((challenge) => (
                <div key={challenge.id} className="rounded-lg border border-slate-800">
                  <button
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 text-left text-sm",
                      selectedId === challenge.id ? "bg-yellow-400/10" : "hover:bg-slate-900",
                    )}
                    onClick={() => {
                      setSelectedId(selectedId === challenge.id ? null : challenge.id)
                      seek(challenge.t)
                    }}
                  >
                    <Zap className="h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
                    <span className="flex-1 truncate">{challenge.title}</span>
                    <span className="font-mono text-xs text-slate-500">{formatTime(challenge.t)}</span>
                  </button>
                  {selectedChallenge?.id === challenge.id && (
                    <div className="border-t border-slate-800 p-3">
                      <ChallengeEditor
                        recording={recording}
                        challenge={challenge}
                        playhead={time}
                        onChange={upsertChallenge}
                        onDelete={() => {
                          update({ challenges: recording.challenges.filter((item) => item.id !== challenge.id) })
                          setSelectedId(null)
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </TabsContent>

            <TabsContent value="legendas" className="space-y-3 p-4">
              <Button size="sm" variant="outline" className="w-full" onClick={addCaption}>
                <Captions className="h-3.5 w-3.5" />
                Nova legenda em {formatTime(time)}
              </Button>
              {sortedCaptions.length === 0 && (
                <Empty text="Legendas acompanham a aula na parte de baixo do editor. Ótimas para aulas sem áudio." />
              )}
              {sortedCaptions.map((caption) => (
                <div
                  key={caption.id}
                  className={cn(
                    "space-y-2 rounded-lg border p-3",
                    selectedId === caption.id ? "border-sky-500/60 bg-sky-500/5" : "border-slate-800",
                  )}
                  onFocus={() => setSelectedId(caption.id)}
                >
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <button className="font-mono hover:text-slate-200" onClick={() => seek(caption.t)}>
                      {formatTime(caption.t)}
                    </button>
                    <span>por</span>
                    <Input
                      type="number"
                      min={1}
                      max={30}
                      className="h-7 w-16 text-xs"
                      value={Math.round(caption.duration / 1000)}
                      onChange={(event) => updateCaption({ ...caption, duration: Math.max(1, Number(event.target.value)) * 1000 })}
                      aria-label="Duração em segundos"
                    />
                    <span>s</span>
                    <button
                      className="ml-auto rounded p-1 hover:bg-slate-800 hover:text-slate-200"
                      onClick={() => updateCaption({ ...caption, t: Math.round(time) })}
                      title="Mover para a posição atual"
                    >
                      <Undo2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      className="rounded p-1 hover:bg-slate-800 hover:text-red-400"
                      onClick={() => update({ captions: recording.captions.filter((item) => item.id !== caption.id) })}
                      aria-label="Excluir legenda"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <Textarea
                    rows={2}
                    value={caption.text}
                    placeholder="O que você está explicando neste momento?"
                    onChange={(event) => updateCaption({ ...caption, text: event.target.value })}
                    className="text-sm"
                  />
                </div>
              ))}
            </TabsContent>

            <TabsContent value="cortes" className="space-y-3 p-4">
              <p className="text-xs leading-relaxed text-slate-400">
                Arraste sobre a faixa verde da timeline para selecionar um trecho (uma pausa longa, um erro de digitação) e
                clique em <strong className="text-slate-200">Cortar trecho</strong>. Cortes não apagam nada: a aula apenas
                pula o intervalo, então o código continua consistente.
              </p>
              {cuts.length === 0 && <Empty text="Nenhum trecho cortado." />}
              {cuts.map((cut) => (
                <div key={cut.id} className="flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm">
                  <Scissors className="h-3.5 w-3.5 text-red-400" />
                  <span className="font-mono text-xs">
                    {formatTime(cut.start)} – {formatTime(cut.end)}
                  </span>
                  <span className="text-xs text-slate-500">({formatTime(cut.end - cut.start)})</span>
                  <button
                    className="ml-auto rounded px-2 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                    onClick={() =>
                      update({ cuts: recording.cuts.filter((item) => !(item.start >= cut.start && item.end <= cut.end)) })
                    }
                  >
                    Desfazer
                  </button>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </aside>
      </div>

      <PublishDialog
        open={publishOpen}
        onOpenChange={setPublishOpen}
        recording={recording}
        onPublish={(courseId, moduleId) => {
          update({ status: "published", courseId, moduleId })
          setPublishOpen(false)
          toast.success("Aula publicada!", {
            description: `Agora ela aparece em “${getCourse(courseId)?.title}”.`,
            action: { label: "Abrir", onClick: () => window.open(`/aula/${recording.id}`, "_blank") },
          })
        }}
        onUnpublish={() => {
          update({ status: "draft" })
          setPublishOpen(false)
          toast("A aula voltou a ser rascunho.")
        }}
      />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="font-mono text-slate-200">{value}</dd>
    </div>
  )
}

function Empty({ text }: { text: string }) {
  return <p className="rounded-md border border-dashed border-slate-800 p-3 text-center text-xs text-slate-500">{text}</p>
}

function PublishDialog({
  open,
  onOpenChange,
  recording,
  onPublish,
  onUnpublish,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  recording: Recording
  onPublish: (courseId: string, moduleId: string) => void
  onUnpublish: () => void
}) {
  const [courseId, setCourseId] = useState(recording.courseId ?? courses[0].id)
  const course = getCourse(courseId) ?? courses[0]
  const [moduleId, setModuleId] = useState(recording.moduleId ?? course.modules[0].id)
  const validModule = course.modules.some((module) => module.id === moduleId) ? moduleId : course.modules[0].id
  const missingText = recording.challenges.filter((challenge) => !challenge.description.trim()).length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Publicar aula</DialogTitle>
          <DialogDescription>
            Escolha onde a aula aparece no catálogo. Ela fica salva neste navegador (a demo não tem servidor).
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>Curso</Label>
            <Select value={courseId} onValueChange={setCourseId}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {courses.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Módulo</Label>
            <Select value={validModule} onValueChange={setModuleId}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {course.modules.map((module) => (
                  <SelectItem key={module.id} value={module.id}>
                    {module.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {missingText > 0 && (
            <p className="rounded-md bg-yellow-400/10 px-3 py-2 text-xs text-yellow-200">
              {missingText} desafio(s) sem enunciado. Os alunos vão ver apenas o título.
            </p>
          )}
        </div>
        <DialogFooter className="gap-2">
          {recording.status === "published" && (
            <Button variant="ghost" className="text-red-400 hover:text-red-300" onClick={onUnpublish}>
              Despublicar
            </Button>
          )}
          <Button onClick={() => onPublish(courseId, validModule)}>
            <Rocket className="h-4 w-4" />
            {recording.status === "published" ? "Atualizar publicação" : "Publicar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
