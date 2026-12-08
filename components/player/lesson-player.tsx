"use client"

import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, type ReactNode } from "react"
import { FolderTree, Laptop, PenLine, RotateCcw, Terminal, Zap } from "lucide-react"
import { toast } from "sonner"

import { ChallengePanel } from "@/components/player/challenge-panel"
import { PlayerControls } from "@/components/player/player-controls"
import { usePreviewRuntime } from "@/components/workspace/preview-runtime"
import { PanelToggle, Workspace, type PanelVisibility } from "@/components/workspace/workspace"
import { FOLDER_KEEP } from "@/components/workspace/file-tree"
import { usePlaybackClock } from "@/hooks/use-playback-clock"
import { evaluateChallenge, type CheckResult } from "@/lib/challenges"
import { captionAt, createReplayer, normalizeCuts } from "@/lib/recording/engine"
import type { Challenge, FileMap, Ms, Recording } from "@/lib/types"

export type PlayerController = {
  seek: (t: Ms) => void
  play: () => void
  pause: () => void
}

type LessonPlayerProps = {
  recording: Recording
  audio: Blob | null
  /** Conteúdo à esquerda da barra superior (navegação, título). */
  headerStart?: ReactNode
  /** Conteúdo à direita da barra superior, antes dos botões de painel. */
  headerEnd?: ReactNode
  initialTime?: Ms
  solvedChallenges?: string[]
  onTimeChange?: (t: Ms) => void
  onChallengeSolved?: (challenge: Challenge) => void
  onComplete?: () => void
  /** Tela exibida sobre o editor ao fim da aula. */
  endScreen?: ReactNode
  layoutId?: string
}

type UserCopy = { files: FileMap; activeFile: string }

export const LessonPlayer = forwardRef<PlayerController, LessonPlayerProps>(function LessonPlayer(
  {
    recording,
    audio,
    headerStart,
    headerEnd,
    initialTime = 0,
    solvedChallenges = [],
    onTimeChange,
    onChallengeSolved,
    onComplete,
    endScreen,
    layoutId = "player",
  },
  ref,
) {
  const cuts = useMemo(() => normalizeCuts(recording.cuts, recording.duration), [recording.cuts, recording.duration])
  const challenges = useMemo(() => [...recording.challenges].sort((a, b) => a.t - b.t), [recording.challenges])
  const stops = useMemo(() => challenges.map((challenge) => challenge.t), [challenges])

  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null)
  const [challengeHidden, setChallengeHidden] = useState(false)
  const [results, setResults] = useState<CheckResult[] | null>(null)
  const [ended, setEnded] = useState(false)
  const [showCaptions, setShowCaptions] = useState(true)
  const [panels, setPanels] = useState<PanelVisibility>({ files: true, console: true, preview: true })
  const [userCopy, setUserCopy] = useState<UserCopy | null>(null)
  const [manualRun, setManualRun] = useState<{ files: FileMap; key: number; base: number } | null>(null)
  const runCounter = useRef(1000)

  const onStop = useCallback(
    (t: Ms) => {
      setActiveChallenge(challenges.find((challenge) => challenge.t === t) ?? null)
      setChallengeHidden(false)
      setResults(null)
    },
    [challenges],
  )
  const onEnded = useCallback(() => {
    setEnded(true)
    onComplete?.()
  }, [onComplete])

  const clock = usePlaybackClock({
    duration: recording.duration,
    cuts,
    audio,
    stops,
    onStop,
    onEnded,
    initialTime,
  })

  useImperativeHandle(ref, () => ({ seek: clock.seek, play: clock.play, pause: clock.pause }), [clock.seek, clock.play, clock.pause])

  // Estado do código do instrutor no instante atual.
  const replayer = useMemo(() => createReplayer(recording), [recording])
  const lessonState = replayer.stateAt(clock.time)

  useEffect(() => {
    onTimeChange?.(clock.time)
  }, [clock.time, onTimeChange])

  const editing = userCopy !== null
  const files = userCopy?.files ?? lessonState.files
  const activeFile = userCopy?.activeFile ?? lessonState.activeFile

  // O preview segue as execuções do instrutor, a menos que o aluno tenha executado depois.
  const preview =
    manualRun && manualRun.base === lessonState.runCount
      ? { files: manualRun.files, key: manualRun.key }
      : { files: lessonState.previewFiles, key: lessonState.runCount }

  const runtime = usePreviewRuntime()

  const run = useCallback(() => {
    runCounter.current += 1
    setManualRun({ files, key: runCounter.current, base: lessonState.runCount })
  }, [files, lessonState.runCount])

  const backToLesson = useCallback(() => {
    setUserCopy(null)
    setManualRun(null)
  }, [])

  const play = useCallback(() => {
    if (userCopy) {
      backToLesson()
      toast("De volta ao código do instrutor", { description: "Pause a qualquer momento para editar de novo." })
    }
    setActiveChallenge(null)
    setEnded(false)
    clock.play()
  }, [userCopy, backToLesson, clock])

  const playerClock = useMemo(() => ({ ...clock, play, toggle: () => (clock.playing ? clock.pause() : play()) }), [clock, play])

  // Barra de espaço = play/pause, exceto quando o foco está no editor ou em campos.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (event.code !== "Space" || target.closest("input, textarea, [contenteditable=true], .cm-editor, button, [role=slider]")) return
      event.preventDefault()
      playerClock.toggle()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [playerClock])

  const startUserCopy = (update: (copy: UserCopy) => UserCopy) => {
    setUserCopy((current) => update(current ?? { files: { ...lessonState.files }, activeFile: lessonState.activeFile }))
  }

  const canEdit = !clock.playing

  const check = () => {
    if (!activeChallenge) return
    const next = evaluateChallenge(activeChallenge, files)
    setResults(next)
    if (next.length > 0 && next.every((result) => result.passed)) onChallengeSolved?.(activeChallenge)
  }

  const caption = showCaptions ? captionAt(recording.captions, clock.time) : null

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-slate-800 bg-[#0a0a0a] px-3">
        <div className="flex min-w-0 flex-1 items-center gap-2">{headerStart}</div>
        {headerEnd}
        {activeChallenge && challengeHidden && (
          <button
            onClick={() => setChallengeHidden(false)}
            className="flex items-center gap-1.5 rounded-md bg-yellow-400/10 px-2.5 py-1.5 text-xs font-medium text-yellow-300 hover:bg-yellow-400/20"
          >
            <Zap className="h-3.5 w-3.5 fill-current" />
            Desafio
          </button>
        )}
        <div className="flex items-center gap-1">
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
      </header>

      <Workspace
        layoutId={layoutId}
        files={files}
        activeFile={activeFile}
        onSelectFile={(file) => (editing || canEdit ? startUserCopy((copy) => ({ ...copy, activeFile: file })) : undefined)}
        onChange={canEdit ? (file, content) => startUserCopy((copy) => ({ ...copy, files: { ...copy.files, [file]: content } })) : undefined}
        onCreateFile={
          canEdit
            ? (path) => startUserCopy((copy) => ({ files: { ...copy.files, [path]: "" }, activeFile: path }))
            : undefined
        }
        onCreateFolder={
          canEdit ? (path) => startUserCopy((copy) => ({ ...copy, files: { ...copy.files, [`${path}/${FOLDER_KEEP}`]: "" } })) : undefined
        }
        onDeleteFile={
          canEdit
            ? (path) =>
                startUserCopy((copy) => {
                  const next = { ...copy.files }
                  delete next[path]
                  return { files: next, activeFile: copy.activeFile === path ? Object.keys(next)[0] : copy.activeFile }
                })
            : undefined
        }
        cursor={editing ? null : lessonState.cursor}
        showCursor={clock.playing}
        previewFiles={preview.files}
        runKey={preview.key}
        onRun={run}
        runtime={runtime}
        panels={panels}
        editorBanner={
          editing ? (
            <div className="flex shrink-0 items-center gap-2 border-b border-brand/30 bg-brand/10 px-3 py-1.5 text-xs text-brand">
              <PenLine className="h-3.5 w-3.5" />
              <span className="flex-1">Você está editando sua cópia do código. Dar play volta para a aula.</span>
              <button onClick={backToLesson} className="flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-brand/20">
                <RotateCcw className="h-3 w-3" />
                Descartar
              </button>
            </div>
          ) : !clock.playing && clock.time > 0 && !ended && !activeChallenge ? (
            <div className="shrink-0 border-b border-slate-800 bg-[#101010] px-3 py-1.5 text-xs text-slate-400">
              Aula pausada — clique no código e edite à vontade.
            </div>
          ) : null
        }
        editorOverlay={
          <>
            {caption && (
              <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex justify-center px-6">
                <p className="max-w-2xl rounded-lg bg-black/80 px-4 py-2 text-center text-sm leading-relaxed text-slate-100 shadow-lg backdrop-blur">
                  {caption.text}
                </p>
              </div>
            )}
            {activeChallenge && !challengeHidden && (
              <ChallengePanel
                key={activeChallenge.id}
                challenge={activeChallenge}
                results={results}
                onCheck={check}
                onContinue={play}
                onDismiss={() => setChallengeHidden(true)}
              />
            )}
            {ended && endScreen}
            {!clock.playing && clock.time === 0 && !editing && (
              <button
                onClick={play}
                className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-[1px] transition-colors hover:bg-black/30"
                aria-label="Começar aula"
              >
                <span className="flex items-center gap-3 rounded-full bg-brand px-6 py-3 font-semibold text-black shadow-xl">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10">▶</span>
                  Começar aula
                </span>
              </button>
            )}
          </>
        }
      />

      <PlayerControls
        clock={playerClock}
        duration={recording.duration}
        cuts={cuts}
        challenges={challenges}
        solvedChallenges={solvedChallenges}
        showCaptions={showCaptions}
        onToggleCaptions={setShowCaptions}
        hasCaptions={recording.captions.length > 0}
      />
    </div>
  )
})
