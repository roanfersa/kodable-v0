"use client"

import { useState } from "react"
import Link from "next/link"
import { Captions, ExternalLink, Mic, MoreHorizontal, Pencil, Trash2, Video, Zap } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { formatTime, normalizeCuts, virtualDuration } from "@/lib/recording/engine"
import { getCourse } from "@/lib/seed/courses"
import { deleteRecording } from "@/lib/storage/recordings"
import type { Recording } from "@/lib/types"

export function RecordingList({ recordings }: { recordings: Recording[] }) {
  const [toDelete, setToDelete] = useState<Recording | null>(null)

  return (
    <>
      <ul className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800 bg-card">
        {recordings.map((recording) => {
          const recorded = recording.duration > 0
          const href = recorded ? `/gravador/${recording.id}/editar` : `/gravador/${recording.id}`
          const course = recording.courseId ? getCourse(recording.courseId) : undefined
          return (
            <li key={recording.id} className="flex items-center gap-4 px-4 py-3.5">
              <Link href={href} className="min-w-0 flex-1">
                <p className="flex items-center gap-2">
                  <span className="truncate font-medium text-slate-100 hover:text-brand">{recording.title}</span>
                  <Badge variant={recording.status === "published" ? "default" : "secondary"} className="shrink-0 text-[10px]">
                    {recording.status === "published" ? "Publicada" : recorded ? "Rascunho" : "Não gravada"}
                  </Badge>
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-slate-500">
                  {recorded && (
                    <span className="font-mono">
                      {formatTime(virtualDuration(recording.duration, normalizeCuts(recording.cuts, recording.duration)))}
                    </span>
                  )}
                  {recording.hasAudio && (
                    <span className="flex items-center gap-1">
                      <Mic className="h-3 w-3" /> áudio
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Zap className="h-3 w-3" /> {recording.challenges.length}
                  </span>
                  <span className="flex items-center gap-1">
                    <Captions className="h-3 w-3" /> {recording.captions.length}
                  </span>
                  {course && recording.status === "published" && <span>em {course.title}</span>}
                  <span>editada {new Date(recording.updatedAt).toLocaleDateString("pt-BR")}</span>
                </p>
              </Link>
              <Button size="sm" variant="outline" asChild className="hidden sm:inline-flex">
                <Link href={href}>{recorded ? "Editar" : "Gravar"}</Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost" aria-label={`Ações de ${recording.title}`}>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {recorded && (
                    <DropdownMenuItem asChild>
                      <Link href={`/gravador/${recording.id}/editar`}>
                        <Pencil className="h-4 w-4" /> Editar
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link href={`/gravador/${recording.id}`}>
                      <Video className="h-4 w-4" /> {recorded ? "Regravar" : "Gravar"}
                    </Link>
                  </DropdownMenuItem>
                  {recording.status === "published" && (
                    <DropdownMenuItem asChild>
                      <Link href={`/aula/${recording.id}`}>
                        <ExternalLink className="h-4 w-4" /> Ver como aluno
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-400 focus:text-red-300" onSelect={() => setToDelete(recording)}>
                    <Trash2 className="h-4 w-4" /> Excluir
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          )
        })}
      </ul>

      <AlertDialog open={!!toDelete} onOpenChange={(open) => !open && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir “{toDelete?.title}”?</AlertDialogTitle>
            <AlertDialogDescription>
              A gravação, o áudio e a publicação serão apagados deste navegador. Não dá para desfazer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 text-white hover:bg-red-700"
              onClick={async () => {
                if (!toDelete) return
                await deleteRecording(toDelete.id)
                toast("Aula excluída")
                setToDelete(null)
              }}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
