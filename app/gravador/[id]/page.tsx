"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Circle, FolderTree, Laptop, Loader2, Mic, MicOff, Pause, Play, Square, Terminal, Zap } from "lucide-react"
import { toast } from "sonner"

import { usePreviewRuntime } from "@/components/workspace/preview-runtime"
import { PanelToggle, Workspace, type PanelVisibility } from "@/components/workspace/workspace"
import { FOLDER_KEEP } from "@/components/workspace/file-tree"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { useRecorder } from "@/hooks/use-recorder"
import { createId, diffText, formatTime } from "@/lib/recording/engine"
import { getRecording, saveAudio, saveRecording } from "@/lib/storage/recordings"
import type { Challenge, FileMap, Recording, RecordingEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function StudioPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [recording, setRecording] = useState<Recording | null | undefined>(undefined)
  const [files, setFiles] = useState<FileMap>({})
  const [activeFile, setActiveFile] = useState("")
  const [preview, setPreview] = useState<{ files: FileMap; key: number }>({ files: {}, key: 0 })
  const [panels, setPanels] = useState<PanelVisibility>({ files: true, console: true, preview: true })
  const [useMic, setUseMic] = useState(true)
  const [challengeDialog, setChallengeDialog] = useState(false)
  const [challengeDraft, setChallengeDraft] = useState({ title: "", description: "" })
  const [saving, setSaving] = useState(false)

  const recorder = useRecorder()
  const runtime = usePreviewRuntime()
  const events = useRef<RecordingEvent[]>([])
  const challenges = useRef<Challenge[]>([])
  const startFiles = useRef<{ files: FileMap; activeFile: string } | null>(null)
  // Cópia síncrona dos arquivos: o diff de cada tecla precisa do conteúdo anterior exato.
  const filesRef = useRef<FileMap>({})
  const isCapturing = recorder.status === "recording" || recorder.status === "paused"

  useEffect(() => {
    getRecording(id).then((found) => {
      setRecording(found ?? null)
      if (found) {
        filesRef.current = found.initialFiles
        setFiles(found.initialFiles)
        setActiveFile(found.initialActiveFile)
        setPreview({ files: found.initialFiles, key: 1 })
      }
    })
  }, [id])

  // Evita perder uma gravação em andamento ao fechar a aba.
  useEffect(() => {
    if (!isCapturing) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [isCapturing])

  const record = useCallback(
    (event: RecordingEvent) => {
      if (isCapturing) events.current.push(event)
    },
    [isCapturing],
  )

  const updateFiles = useCallback((next: FileMap) => {
    filesRef.current = next
    setFiles(next)
  }, [])

  const onChange = useCallback(
    (file: string, content: string) => {
      const change = diffText(filesRef.current[file] ?? "", content)
      if (!change) return
      record({ type: "edit", t: Math.round(recorder.now()), file, ...change })
      updateFiles({ ...filesRef.current, [file]: content })
    },
    [record, recorder, updateFiles],
  )

  const selectFile = (file: string) => {
    if (file === activeFile) return
    setActiveFile(file)
    record({ type: "select", t: Math.round(recorder.now()), file })
  }

  const createFile = (path: string) => {
    updateFiles({ ...filesRef.current, [path]: "" })
    setActiveFile(path)
    record({ type: "create", t: Math.round(recorder.now()), file: path, content: "" })
  }

  const createFolder = (path: string) => {
    const keep = `${path}/${FOLDER_KEEP}`
    updateFiles({ ...filesRef.current, [keep]: "" })
    record({ type: "create", t: Math.round(recorder.now()), file: keep, content: "" })
  }

  const deleteFile = (path: string) => {
    const next = { ...filesRef.current }
    delete next[path]
    updateFiles(next)
    if (activeFile === path) setActiveFile(Object.keys(next)[0] ?? "")
    record({ type: "delete", t: Math.round(recorder.now()), file: path })
  }

  const run = useCallback(() => {
    setPreview((current) => ({ files, key: current.key + 1 }))
    record({ type: "run", t: Math.round(recorder.now()) })
  }, [files, record, recorder])

  const start = async () => {
    events.current = []
    challenges.current = []
    startFiles.current = { files: { ...files }, activeFile }
    await recorder.start(useMic)
  }

  useEffect(() => {
    if (recorder.micError) toast.warning(recorder.micError)
  }, [recorder.micError])

  const addChallenge = () => {
    challenges.current.push({
      id: createId("desafio"),
      t: Math.round(recorder.now()),
      title: challengeDraft.title.trim() || `Desafio ${challenges.current.length + 1}`,
      description: challengeDraft.description.trim() || "Descreva o desafio na edição da aula.",
      checks: [],
    })
    setChallengeDraft({ title: "", description: "" })
    setChallengeDialog(false)
    toast.success("Desafio marcado neste ponto da aula", { description: "Você pode ajustar o texto e as verificações na edição." })
  }

  const finish = async () => {
    if (!recording || !startFiles.current) return
    setSaving(true)
    const { duration, audio } = await recorder.stop()
    if (audio) await saveAudio(recording.id, audio)
    await saveRecording({
      ...recording,
      initialFiles: startFiles.current.files,
      initialActiveFile: startFiles.current.activeFile,
      events: events.current,
      duration,
      challenges: challenges.current,
      captions: [],
      cuts: [],
      hasAudio: !!audio,
    })
    router.push(`/gravador/${recording.id}/editar`)
  }

  if (recording === undefined) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-400">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Abrindo estúdio…
      </div>
    )
  }
  if (recording === null) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <p className="text-slate-300">Gravação não encontrada.</p>
        <Button asChild>
          <Link href="/gravador">Criar nova aula</Link>
        </Button>
      </div>
    )
  }

  const alreadyRecorded = recording.events.length > 0 || recording.duration > 0

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-slate-800 bg-[#0a0a0a] px-3">
        <Link
          href="/instructor/aulas"
          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          aria-label="Voltar para minhas aulas"
          onClick={(event) => {
            if (isCapturing && !confirm("A gravação em andamento será perdida. Sair mesmo assim?")) event.preventDefault()
          }}
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-slate-100">{recording.title}</p>
          <p className="text-xs text-slate-500">Estúdio de gravação</p>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {recorder.status === "idle" && (
            <label className="flex items-center gap-2 rounded-md px-2 py-1 text-xs text-slate-300">
              {useMic ? <Mic className="h-4 w-4 text-brand" /> : <MicOff className="h-4 w-4 text-slate-500" />}
              <span className="hidden sm:inline">Microfone</span>
              <Switch checked={useMic} onCheckedChange={setUseMic} aria-label="Gravar áudio do microfone" />
            </label>
          )}

          {isCapturing && (
            <div
              className={cn(
                "flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-sm tabular-nums",
                recorder.status === "recording" ? "border-red-800 bg-red-950/40 text-red-200" : "border-yellow-800 bg-yellow-950/30 text-yellow-200",
              )}
            >
              <span className={cn("h-2 w-2 rounded-full", recorder.status === "recording" ? "animate-pulse bg-red-500" : "bg-yellow-400")} />
              {recorder.status === "recording" ? "REC" : "PAUSA"} {formatTime(recorder.elapsed)}
              {recorder.level > 0 && (
                <span className="ml-1 flex h-3 w-10 items-center overflow-hidden rounded bg-slate-800" aria-hidden>
                  <span className="h-full bg-brand transition-[width]" style={{ width: `${Math.min(100, recorder.level * 250)}%` }} />
                </span>
              )}
            </div>
          )}

          {recorder.status === "idle" && (
            <Button onClick={start} className="bg-red-600 text-white hover:bg-red-700">
              <Circle className="h-3.5 w-3.5 fill-current" />
              {alreadyRecorded ? "Regravar" : "Gravar"}
            </Button>
          )}
          {recorder.status === "recording" && (
            <>
              <Button variant="outline" onClick={() => setChallengeDialog(true)} className="border-yellow-700 text-yellow-300 hover:bg-yellow-950/40">
                <Zap className="h-4 w-4" />
                <span className="hidden md:inline">Marcar desafio</span>
              </Button>
              <Button variant="outline" onClick={recorder.pause}>
                <Pause className="h-4 w-4" />
                <span className="hidden md:inline">Pausar</span>
              </Button>
            </>
          )}
          {recorder.status === "paused" && (
            <Button variant="outline" onClick={recorder.resume}>
              <Play className="h-4 w-4" />
              Continuar
            </Button>
          )}
          {isCapturing && (
            <Button onClick={finish} disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Square className="h-3.5 w-3.5 fill-current" />}
              Concluir
            </Button>
          )}

          <div className="ml-1 hidden items-center gap-1 sm:flex">
            <PanelToggle label="Arquivos" active={panels.files} onClick={() => setPanels((p) => ({ ...p, files: !p.files }))}>
              <FolderTree className="h-4 w-4" />
            </PanelToggle>
            <PanelToggle label="Console" active={panels.console} onClick={() => setPanels((p) => ({ ...p, console: !p.console }))}>
              <Terminal className="h-4 w-4" />
            </PanelToggle>
            <PanelToggle label="Navegador" active={panels.preview} onClick={() => setPanels((p) => ({ ...p, preview: !p.preview }))}>
              <Laptop className="h-4 w-4" />
            </PanelToggle>
          </div>
        </div>
      </header>

      <Workspace
        layoutId="studio"
        files={files}
        activeFile={activeFile}
        onSelectFile={selectFile}
        onChange={onChange}
        onCreateFile={createFile}
        onCreateFolder={createFolder}
        onDeleteFile={deleteFile}
        previewFiles={preview.files}
        runKey={preview.key}
        onRun={run}
        runtime={runtime}
        panels={panels}
        editorBanner={
          recorder.status === "idle" ? (
            <div className="shrink-0 border-b border-slate-800 bg-[#101010] px-3 py-2 text-xs text-slate-400">
              {alreadyRecorded ? (
                <>
                  Esta aula já tem uma gravação.{" "}
                  <Link href={`/gravador/${recording.id}/editar`} className="text-brand hover:underline">
                    Ir para a edição
                  </Link>{" "}
                  ou clique em <strong className="text-slate-200">Regravar</strong> para substituí-la.
                </>
              ) : (
                <>
                  Prepare o <strong className="text-slate-200">código inicial</strong> que o aluno verá no começo. Quando
                  estiver pronto, clique em <strong className="text-red-400">Gravar</strong>: cada tecla, troca de arquivo e
                  execução vira parte da aula.
                </>
              )}
            </div>
          ) : null
        }
      />

      <Dialog open={challengeDialog} onOpenChange={setChallengeDialog}>
        <DialogContent>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              addChallenge()
            }}
          >
            <DialogHeader>
              <DialogTitle>Marcar desafio em {formatTime(recorder.elapsed)}</DialogTitle>
              <DialogDescription>
                A aula vai pausar aqui para o aluno tentar sozinho. A gravação continua enquanto você escreve — se quiser,
                pause antes. Verificações automáticas são configuradas na edição.
              </DialogDescription>
            </DialogHeader>
            <div className="my-4 space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="challenge-title">Título</Label>
                <Input
                  id="challenge-title"
                  autoFocus
                  value={challengeDraft.title}
                  onChange={(event) => setChallengeDraft((draft) => ({ ...draft, title: event.target.value }))}
                  placeholder="Ex.: Centralize o card"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="challenge-description">O que o aluno deve fazer</Label>
                <Textarea
                  id="challenge-description"
                  rows={3}
                  value={challengeDraft.description}
                  onChange={(event) => setChallengeDraft((draft) => ({ ...draft, description: event.target.value }))}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setChallengeDialog(false)}>
                Cancelar
              </Button>
              <Button type="submit">
                <Zap className="h-4 w-4" />
                Marcar desafio
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
