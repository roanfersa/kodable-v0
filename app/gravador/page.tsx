"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Clapperboard, Mic, MousePointerClick, Scissors, Zap } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/contexts/auth-context"
import { createId } from "@/lib/recording/engine"
import { saveRecording } from "@/lib/storage/recordings"
import { templates } from "@/lib/templates"
import type { Recording } from "@/lib/types"
import { cn } from "@/lib/utils"

const steps = [
  { icon: MousePointerClick, title: "Prepare o código", text: "Ajuste os arquivos iniciais antes de começar a gravar." },
  { icon: Mic, title: "Grave", text: "Cada tecla vira um evento com timestamp, junto com sua voz (opcional)." },
  { icon: Zap, title: "Marque desafios", text: "Pause a aula para o aluno colocar a mão no código." },
  { icon: Scissors, title: "Edite e publique", text: "Corte trechos, escreva legendas e publique em um curso." },
]

export default function NewRecordingPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [templateId, setTemplateId] = useState(templates[0].id)
  const [creating, setCreating] = useState(false)

  const create = async (event: React.FormEvent) => {
    event.preventDefault()
    setCreating(true)
    const template = templates.find((item) => item.id === templateId)!
    const recording: Recording = {
      id: createId("aula"),
      title: title.trim() || "Aula sem título",
      description: description.trim(),
      author: user?.name ?? "Instrutor",
      createdAt: Date.now(),
      updatedAt: Date.now(),
      status: "draft",
      initialFiles: template.files,
      initialActiveFile: template.activeFile,
      events: [],
      duration: 0,
      challenges: [],
      captions: [],
      cuts: [],
      hasAudio: false,
    }
    await saveRecording(recording)
    router.push(`/gravador/${recording.id}`)
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
      <PageHeader
        title="Gravar nova aula"
        description="Em vez de vídeo, a Kodable grava o que você digita. O aluno assiste, pausa e edita o mesmo código."
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <form onSubmit={create} className="space-y-6 rounded-xl border border-slate-800 bg-card p-6">
          <div className="space-y-2">
            <Label htmlFor="title">Título da aula</Label>
            <Input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex.: Seletores CSS na prática"
              maxLength={80}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="O que o aluno vai aprender nesta aula?"
              rows={3}
              maxLength={240}
            />
          </div>
          <fieldset className="space-y-2">
            <legend className="mb-2 text-sm font-medium">Código inicial</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {templates.map((template) => (
                <button
                  type="button"
                  key={template.id}
                  onClick={() => setTemplateId(template.id)}
                  aria-pressed={templateId === template.id}
                  className={cn(
                    "rounded-lg border p-3 text-left transition-colors",
                    templateId === template.id
                      ? "border-brand bg-brand/10"
                      : "border-slate-800 hover:border-slate-600 hover:bg-slate-900",
                  )}
                >
                  <span className="block text-sm font-medium text-slate-100">{template.label}</span>
                  <span className="mt-1 block text-xs text-slate-400">{template.description}</span>
                  <span className="mt-2 block font-mono text-[11px] text-slate-500">
                    {Object.keys(template.files).join(" · ")}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <Button type="submit" size="lg" disabled={creating} className="w-full sm:w-auto">
            <Clapperboard className="h-4 w-4" />
            Abrir estúdio de gravação
          </Button>
        </form>

        <ol className="space-y-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <step.icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-slate-100">
                  {index + 1}. {step.title}
                </p>
                <p className="text-sm text-slate-400">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
