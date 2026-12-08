"use client"

import { useEffect, type ReactNode } from "react"
import { Play } from "lucide-react"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { CodeEditor } from "@/components/workspace/code-editor"
import { FileTree } from "@/components/workspace/file-tree"
import { ConsolePanel, PreviewFrame, type PreviewRuntime } from "@/components/workspace/preview-runtime"
import { languageOf } from "@/lib/recording/engine"
import type { FileMap } from "@/lib/types"
import { cn } from "@/lib/utils"

export type PanelVisibility = { files: boolean; console: boolean; preview: boolean }

type WorkspaceProps = {
  files: FileMap
  activeFile: string
  onSelectFile: (file: string) => void
  /** Sem `onChange` o editor fica somente leitura. */
  onChange?: (file: string, content: string) => void
  cursor?: { file: string; pos: number } | null
  showCursor?: boolean
  previewFiles: FileMap
  runKey: number
  onRun: () => void
  runtime: PreviewRuntime
  panels: PanelVisibility
  onCreateFile?: (path: string) => void
  onCreateFolder?: (path: string) => void
  onDeleteFile?: (path: string) => void
  /** Conteúdo sobreposto ao editor (legendas, avisos). */
  editorOverlay?: ReactNode
  /** Faixa logo acima do editor (ex.: "você está editando sua versão"). */
  editorBanner?: ReactNode
  /** Identificador para lembrar o tamanho dos painéis entre visitas. */
  layoutId: string
}

const LANGUAGE_LABEL: Record<string, string> = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  json: "JSON",
  markdown: "Markdown",
  text: "Texto",
}

export function Workspace({
  files,
  activeFile,
  onSelectFile,
  onChange,
  cursor,
  showCursor,
  previewFiles,
  runKey,
  onRun,
  runtime,
  panels,
  onCreateFile,
  onCreateFolder,
  onDeleteFile,
  editorOverlay,
  editorBanner,
  layoutId,
}: WorkspaceProps) {
  // Ctrl/⌘ + Enter executa o código, como em IDEs online.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault()
        onRun()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onRun])

  const fileList = Object.keys(files)
  const hasActiveFile = files[activeFile] !== undefined

  return (
    <ResizablePanelGroup direction="horizontal" autoSaveId={`${layoutId}:h`} className="min-h-0 flex-1">
      {panels.files && (
        <>
          <ResizablePanel id="files" order={1} defaultSize={16} minSize={10} maxSize={30}>
            <FileTree
              files={fileList}
              activeFile={activeFile}
              onSelect={onSelectFile}
              onCreateFile={onCreateFile}
              onCreateFolder={onCreateFolder}
              onDelete={onDeleteFile}
            />
          </ResizablePanel>
          <ResizableHandle />
        </>
      )}

      <ResizablePanel id="center" order={2} defaultSize={48} minSize={25}>
        <ResizablePanelGroup direction="vertical" autoSaveId={`${layoutId}:v`}>
          <ResizablePanel id="editor" order={1} defaultSize={70} minSize={30}>
            <div className="flex h-full flex-col">
              <div className="flex h-9 shrink-0 items-center justify-between border-b border-slate-800 bg-[#0a0a0a] pl-3 pr-1">
                <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
                  <span className="truncate text-slate-200">{activeFile || "sem arquivo"}</span>
                  {hasActiveFile && <span className="text-slate-600">{LANGUAGE_LABEL[languageOf(activeFile)]}</span>}
                  {!onChange && (
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 font-sans text-[10px] uppercase tracking-wide text-slate-400">
                      reproduzindo
                    </span>
                  )}
                </div>
                <button
                  onClick={onRun}
                  className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium text-brand hover:bg-brand/10"
                  title="Executar (Ctrl/⌘ + Enter)"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Executar
                </button>
              </div>
              {editorBanner}
              <div className="relative min-h-0 flex-1">
                {hasActiveFile ? (
                  <CodeEditor
                    key={activeFile}
                    file={activeFile}
                    value={files[activeFile]}
                    onChange={onChange ? (content) => onChange(activeFile, content) : undefined}
                    readOnly={!onChange}
                    cursor={cursor && cursor.file === activeFile ? cursor.pos : null}
                    showCursor={showCursor}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-500">
                    Selecione um arquivo para editar.
                  </div>
                )}
                {editorOverlay}
              </div>
            </div>
          </ResizablePanel>
          {panels.console && (
            <>
              <ResizableHandle />
              <ResizablePanel id="console" order={2} defaultSize={30} minSize={12}>
                <ConsolePanel runtime={runtime} />
              </ResizablePanel>
            </>
          )}
        </ResizablePanelGroup>
      </ResizablePanel>

      {panels.preview && (
        <>
          <ResizableHandle />
          <ResizablePanel id="preview" order={3} defaultSize={36} minSize={20}>
            <PreviewFrame runtime={runtime} files={previewFiles} runKey={runKey} onRefresh={onRun} />
          </ResizablePanel>
        </>
      )}
    </ResizablePanelGroup>
  )
}

export function PanelToggle({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean
  onClick: () => void
  label: string
  children: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
        active ? "bg-slate-800 text-slate-100" : "text-slate-500 hover:bg-slate-800/60 hover:text-slate-200",
      )}
    >
      {children}
    </button>
  )
}
