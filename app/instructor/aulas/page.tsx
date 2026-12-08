"use client"

import { useState } from "react"
import Link from "next/link"
import { Clapperboard, Loader2 } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { RecordingList } from "@/components/studio/recording-list"
import { Button } from "@/components/ui/button"
import { useRecordings } from "@/lib/catalog"
import { cn } from "@/lib/utils"

const FILTERS = [
  { id: "todas", label: "Todas" },
  { id: "published", label: "Publicadas" },
  { id: "draft", label: "Rascunhos" },
] as const

export default function InstructorLessonsPage() {
  const recordings = useRecordings()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("todas")
  const visible = (recordings ?? []).filter((recording) => filter === "todas" || recording.status === filter)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
      <PageHeader
        title="Minhas aulas"
        description="Gravações feitas neste navegador. Publique-as para aparecerem no catálogo."
        actions={
          <Button asChild>
            <Link href="/gravador">
              <Clapperboard className="h-4 w-4" />
              Gravar aula
            </Link>
          </Button>
        }
      />

      <div className="mb-4 flex gap-1">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm",
              filter === item.id ? "bg-slate-800 text-slate-100" : "text-slate-400 hover:text-slate-200",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {recordings === null ? (
        <div className="flex items-center gap-2 py-10 text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin" /> Carregando…
        </div>
      ) : visible.length ? (
        <RecordingList recordings={visible} />
      ) : (
        <div className="rounded-xl border border-dashed border-slate-800 p-10 text-center">
          <p className="text-slate-300">Nenhuma aula {filter === "published" ? "publicada" : filter === "draft" ? "em rascunho" : "ainda"}.</p>
          <p className="mt-1 text-sm text-slate-500">Grave sua primeira aula: leva menos de um minuto para testar.</p>
          <Button className="mt-5" asChild>
            <Link href="/gravador">Gravar aula</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
