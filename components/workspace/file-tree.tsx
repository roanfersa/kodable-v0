"use client"

import { useMemo, useState } from "react"
import { ChevronDown, ChevronRight, FilePlus2, FileCode2, FileJson, FileText, FolderPlus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { languageOf } from "@/lib/recording/engine"
import { cn } from "@/lib/utils"

/** Arquivo invisível que mantém uma pasta vazia existindo. */
export const FOLDER_KEEP = ".keep"

type TreeNode = { name: string; path: string; children?: TreeNode[] }

function buildTree(paths: string[]): TreeNode[] {
  const root: TreeNode = { name: "", path: "", children: [] }
  for (const path of paths) {
    const parts = path.split("/")
    let node = root
    parts.forEach((part, index) => {
      const isFile = index === parts.length - 1
      const nodePath = parts.slice(0, index + 1).join("/")
      let child = node.children!.find((item) => item.name === part && !!item.children === !isFile)
      if (!child) {
        child = isFile ? { name: part, path: nodePath } : { name: part, path: nodePath, children: [] }
        node.children!.push(child)
      }
      node = child
    })
  }
  const sort = (nodes: TreeNode[]): TreeNode[] =>
    nodes
      .filter((node) => node.name !== FOLDER_KEEP)
      .sort((a, b) => Number(!!b.children) - Number(!!a.children) || a.name.localeCompare(b.name))
      .map((node) => (node.children ? { ...node, children: sort(node.children) } : node))
  return sort(root.children!)
}

function FileIcon({ name }: { name: string }) {
  const language = languageOf(name)
  if (language === "html") return <FileCode2 className="h-4 w-4 shrink-0 text-orange-400" />
  if (language === "css") return <FileCode2 className="h-4 w-4 shrink-0 text-sky-400" />
  if (language === "javascript") return <FileCode2 className="h-4 w-4 shrink-0 text-yellow-300" />
  if (language === "json") return <FileJson className="h-4 w-4 shrink-0 text-emerald-300" />
  return <FileText className="h-4 w-4 shrink-0 text-slate-400" />
}

type FileTreeProps = {
  files: string[]
  activeFile: string
  onSelect: (file: string) => void
  /** Sem estas funções a árvore é somente leitura (ex.: reprodução da aula). */
  onCreateFile?: (path: string) => void
  onCreateFolder?: (path: string) => void
  onDelete?: (path: string) => void
}

type DialogState = { mode: "file" | "folder"; parent: string } | { mode: "delete"; path: string } | null

export function FileTree({ files, activeFile, onSelect, onCreateFile, onCreateFolder, onDelete }: FileTreeProps) {
  const tree = useMemo(() => buildTree(files), [files])
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const [dialog, setDialog] = useState<DialogState>(null)
  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const editable = !!onCreateFile

  const openDialog = (state: DialogState) => {
    setName("")
    setError("")
    setDialog(state)
  }

  const confirm = () => {
    if (!dialog) return
    if (dialog.mode === "delete") {
      onDelete?.(dialog.path)
      setDialog(null)
      return
    }
    const clean = name.trim().replace(/^\/+|\/+$/g, "")
    if (!clean || /[\\:*?"<>|]/.test(clean) || clean.split("/").some((part) => part === ".." || part === "")) {
      setError("Use um nome válido, como estilos.css ou pasta/arquivo.js")
      return
    }
    const path = dialog.parent ? `${dialog.parent}/${clean}` : clean
    if (dialog.mode === "file") {
      if (files.includes(path)) return setError("Já existe um arquivo com esse nome.")
      onCreateFile?.(path)
    } else {
      onCreateFolder?.(path)
    }
    setDialog(null)
  }

  const renderNode = (node: TreeNode, depth: number) => {
    if (node.children) {
      const isCollapsed = collapsed[node.path]
      return (
        <div key={node.path}>
          <div
            className="group flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-slate-300 hover:bg-slate-800/60"
            style={{ paddingLeft: 8 + depth * 12 }}
            onClick={() => setCollapsed((current) => ({ ...current, [node.path]: !current[node.path] }))}
          >
            {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            <span className="flex-1 truncate">{node.name}</span>
            {editable && (
              <span className="hidden gap-0.5 group-hover:flex">
                <RowAction label={`Novo arquivo em ${node.name}`} onClick={() => openDialog({ mode: "file", parent: node.path })}>
                  <FilePlus2 className="h-3.5 w-3.5" />
                </RowAction>
              </span>
            )}
          </div>
          {!isCollapsed && node.children.map((child) => renderNode(child, depth + 1))}
        </div>
      )
    }

    const active = node.path === activeFile
    return (
      <div
        key={node.path}
        className={cn(
          "group flex cursor-pointer items-center gap-2 rounded px-2 py-1",
          active ? "bg-brand/10 text-brand" : "text-slate-300 hover:bg-slate-800/60",
        )}
        style={{ paddingLeft: 8 + depth * 12 + (depth ? 4 : 0) }}
        onClick={() => onSelect(node.path)}
      >
        <FileIcon name={node.name} />
        <span className="flex-1 truncate">{node.name}</span>
        {onDelete && files.length > 1 && (
          <span className="hidden group-hover:flex">
            <RowAction label={`Excluir ${node.name}`} onClick={() => openDialog({ mode: "delete", path: node.path })}>
              <Trash2 className="h-3.5 w-3.5" />
            </RowAction>
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-[#0a0a0a] text-sm">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-slate-800 px-3">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">Arquivos</span>
        {editable && (
          <div className="flex gap-0.5">
            <RowAction label="Novo arquivo" onClick={() => openDialog({ mode: "file", parent: "" })}>
              <FilePlus2 className="h-4 w-4" />
            </RowAction>
            <RowAction label="Nova pasta" onClick={() => openDialog({ mode: "folder", parent: "" })}>
              <FolderPlus className="h-4 w-4" />
            </RowAction>
          </div>
        )}
      </div>
      <div className="scrollbar-thin flex-1 overflow-auto py-1">{tree.map((node) => renderNode(node, 0))}</div>

      <Dialog open={!!dialog} onOpenChange={(open) => !open && setDialog(null)}>
        <DialogContent className="sm:max-w-md">
          {dialog?.mode === "delete" ? (
            <>
              <DialogHeader>
                <DialogTitle>Excluir arquivo</DialogTitle>
                <DialogDescription>
                  O arquivo <span className="font-mono text-slate-200">{dialog.path}</span> será removido do projeto.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialog(null)}>
                  Cancelar
                </Button>
                <Button variant="destructive" onClick={confirm}>
                  Excluir
                </Button>
              </DialogFooter>
            </>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                confirm()
              }}
            >
              <DialogHeader>
                <DialogTitle>{dialog?.mode === "folder" ? "Nova pasta" : "Novo arquivo"}</DialogTitle>
                <DialogDescription>
                  {dialog?.mode === "folder"
                    ? "Crie uma pasta para organizar os arquivos."
                    : `Inclua a extensão (.html, .css, .js)${dialog && "parent" in dialog && dialog.parent ? ` — será criado em ${dialog.parent}/` : ""}.`}
                </DialogDescription>
              </DialogHeader>
              <Input
                autoFocus
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  setError("")
                }}
                placeholder={dialog?.mode === "folder" ? "componentes" : "sobre.html"}
                className="my-4 font-mono"
              />
              {error && <p className="-mt-2 mb-3 text-sm text-red-400">{error}</p>}
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialog(null)}>
                  Cancelar
                </Button>
                <Button type="submit">Criar</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function RowAction({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation()
        onClick()
      }}
      className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
    >
      {children}
    </button>
  )
}
