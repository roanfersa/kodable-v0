"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ChevronRight, Eraser, RotateCw, Terminal } from "lucide-react"

import {
  buildPreviewDocument,
  CONSOLE_MESSAGE_SOURCE,
  findEntry,
  PREVIEW_MESSAGE_SOURCE,
  resolvePath,
  type LogLevel,
  type PreviewMessage,
} from "@/lib/preview/build-document"
import type { FileMap } from "@/lib/types"
import { cn } from "@/lib/utils"

/** Identificador estável por objeto de arquivos (o mesmo objeto gera o mesmo token). */
const fileVersions = new WeakMap<FileMap, number>()
let fileVersionCounter = 0
function versionOf(files: FileMap) {
  let version = fileVersions.get(files)
  if (version === undefined) {
    version = ++fileVersionCounter
    fileVersions.set(files, version)
  }
  return version
}

export type ConsoleEntry = { id: number; level: LogLevel | "input" | "result"; text: string; ok?: boolean }

/**
 * Estado compartilhado entre o iframe do preview e o console:
 * cada execução gera um token novo e mensagens de iframes antigos são ignoradas.
 * O token vive no próprio iframe (`data-token`), então nunca diverge do documento carregado.
 */
export function usePreviewRuntime() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const currentToken = () => iframeRef.current?.dataset.token ?? ""
  const nextId = useRef(0)
  const [logs, setLogs] = useState<ConsoleEntry[]>([])
  const [entry, setEntry] = useState<string | undefined>(undefined)

  const append = useCallback((item: Omit<ConsoleEntry, "id">) => {
    setLogs((current) => [...current.slice(-300), { ...item, id: nextId.current++ }])
  }, [])

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as PreviewMessage
      if (!data || data.source !== PREVIEW_MESSAGE_SOURCE || data.token !== currentToken()) return
      if (data.type === "log") append({ level: data.level, text: data.text })
      if (data.type === "result") append({ level: "result", text: data.text, ok: data.ok })
      if (data.type === "navigate") setEntry((current) => resolvePath(current ?? "index.html", data.path) ?? current)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [append])

  const evaluate = useCallback(
    (code: string) => {
      append({ level: "input", text: code })
      iframeRef.current?.contentWindow?.postMessage({ source: CONSOLE_MESSAGE_SOURCE, token: currentToken(), code }, "*")
    },
    [append],
  )

  const clear = useCallback(() => setLogs([]), [])

  return { iframeRef, logs, append, evaluate, clear, entry, setEntry }
}

export type PreviewRuntime = ReturnType<typeof usePreviewRuntime>

type PreviewFrameProps = {
  runtime: PreviewRuntime
  files: FileMap
  /** Muda a cada "Executar": recria o iframe mesmo sem alteração de código. */
  runKey: number | string
  onRefresh?: () => void
  className?: string
}

export function PreviewFrame({ runtime, files, runKey, onRefresh, className }: PreviewFrameProps) {
  const { iframeRef, entry, setEntry, clear } = runtime
  const entryPath = findEntry(files, entry) ?? "index.html"

  // Token e documento saem do mesmo cálculo para nunca divergirem.
  const { token, srcDoc } = useMemo(() => {
    const token = `${runKey}:${versionOf(files)}:${entryPath}`
    return { token, srcDoc: buildPreviewDocument(files, token, entryPath) }
  }, [files, runKey, entryPath])

  // Cada execução limpa o console, como um recarregamento de página.
  useEffect(() => {
    clear()
  }, [token, clear])

  return (
    <div className={cn("flex h-full flex-col bg-white", className)}>
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-slate-800 bg-[#0d0d0d] px-2">
        <div className="flex gap-1.5 px-1">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1 rounded bg-[#1a1a1a] px-2 py-1 font-mono text-xs text-slate-400">
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="truncate">/{entryPath}</span>
        </div>
        {entry && entry !== "index.html" && (
          <button
            className="rounded px-1.5 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            onClick={() => setEntry(undefined)}
          >
            início
          </button>
        )}
        {onRefresh && (
          <button
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            onClick={onRefresh}
            title="Recarregar"
            aria-label="Recarregar preview"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <iframe
        ref={iframeRef}
        key={srcDoc}
        data-token={token}
        srcDoc={srcDoc}
        title="Resultado do código"
        sandbox="allow-scripts allow-modals allow-forms"
        className="h-full w-full flex-1 border-0 bg-white"
      />
    </div>
  )
}

export function ConsolePanel({ runtime, className }: { runtime: PreviewRuntime; className?: string }) {
  const { logs, evaluate, clear } = runtime
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [logs])

  const submit = () => {
    const code = input.trim()
    if (!code) return
    evaluate(code)
    setHistory((current) => [...current, code])
    setHistoryIndex(null)
    setInput("")
  }

  const navigateHistory = (direction: -1 | 1) => {
    if (!history.length) return
    const index = historyIndex === null ? history.length : historyIndex
    const next = Math.min(history.length, Math.max(0, index + direction))
    setHistoryIndex(next === history.length ? null : next)
    setInput(next === history.length ? "" : history[next])
  }

  return (
    <div className={cn("flex h-full flex-col bg-[#0a0a0a]", className)}>
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-slate-800 px-3">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-400">
          <Terminal className="h-3.5 w-3.5" />
          Console
        </div>
        <button
          className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
          onClick={clear}
          title="Limpar console"
          aria-label="Limpar console"
        >
          <Eraser className="h-3.5 w-3.5" />
        </button>
      </div>
      <div ref={scrollRef} className="scrollbar-thin flex-1 overflow-auto px-3 py-2 font-mono text-xs leading-relaxed">
        {logs.length === 0 && (
          <p className="text-slate-600">Saídas de console.log e erros do seu código aparecem aqui.</p>
        )}
        {logs.map((log) => (
          <div
            key={log.id}
            className={cn(
              "whitespace-pre-wrap break-words border-b border-slate-900 py-0.5",
              log.level === "error" && "text-red-400",
              log.level === "warn" && "text-yellow-300",
              log.level === "info" && "text-sky-300",
              log.level === "log" && "text-slate-300",
              log.level === "input" && "text-brand",
              log.level === "result" && (log.ok ? "text-slate-400" : "text-red-400"),
            )}
          >
            {log.level === "input" ? "› " : log.level === "result" ? "← " : ""}
            {log.text}
          </div>
        ))}
      </div>
      <div className="flex shrink-0 items-center border-t border-slate-800 px-3">
        <span className="font-mono text-xs text-brand">›</span>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") submit()
            if (event.key === "ArrowUp") {
              event.preventDefault()
              navigateHistory(-1)
            }
            if (event.key === "ArrowDown") {
              event.preventDefault()
              navigateHistory(1)
            }
          }}
          spellCheck={false}
          aria-label="Avaliar expressão JavaScript na página"
          placeholder="Digite JavaScript e pressione Enter (roda dentro da página)"
          className="w-full bg-transparent px-2 py-2 font-mono text-xs text-slate-200 outline-none placeholder:text-slate-600"
        />
      </div>
    </div>
  )
}
