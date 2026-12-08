"use client"

import { useState } from "react"
import { CheckCircle2, CircleX, FlaskConical, Plus, Timer, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { evaluateChallenge } from "@/lib/challenges"
import { formatTime, stateAt } from "@/lib/recording/engine"
import type { Challenge, ChallengeCheck, Ms, Recording } from "@/lib/types"

type ChallengeEditorProps = {
  recording: Recording
  challenge: Challenge
  playhead: Ms
  onChange: (challenge: Challenge) => void
  onDelete: () => void
}

/**
 * Edição de um desafio. O botão "Testar verificações" roda as checagens contra o código
 * no momento do desafio (devem falhar) e contra a solução do instrutor (devem passar).
 */
export function ChallengeEditor({ recording, challenge, playhead, onChange, onDelete }: ChallengeEditorProps) {
  const [test, setTest] = useState<{ before: boolean[]; after: boolean[] } | null>(null)
  const ordered = [...recording.challenges].sort((a, b) => a.t - b.t)
  const next = ordered.find((item) => item.t > challenge.t)
  const solutionTime = next ? next.t - 1 : recording.duration
  const files = Object.keys(stateAt(recording, solutionTime).files).filter((file) => !file.endsWith(".keep"))

  const update = (patch: Partial<Challenge>) => {
    setTest(null)
    onChange({ ...challenge, ...patch })
  }
  const updateCheck = (index: number, check: ChallengeCheck) =>
    update({ checks: challenge.checks.map((item, i) => (i === index ? check : item)) })

  const runTest = () => {
    const before = evaluateChallenge(challenge, stateAt(recording, challenge.t).files).map((result) => result.passed)
    const after = evaluateChallenge(challenge, stateAt(recording, solutionTime).files).map((result) => result.passed)
    setTest({ before, after })
  }

  const defaultFile = files.find((file) => file.endsWith(".html")) ?? files[0] ?? "index.html"

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="challenge-title">Título</Label>
        <Input id="challenge-title" value={challenge.title} onChange={(event) => update({ title: event.target.value })} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="challenge-description">Enunciado</Label>
        <Textarea
          id="challenge-description"
          rows={4}
          value={challenge.description}
          onChange={(event) => update({ description: event.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="challenge-hint">Dica (opcional)</Label>
        <Input id="challenge-hint" value={challenge.hint ?? ""} onChange={(event) => update({ hint: event.target.value || undefined })} />
      </div>
      <div className="flex items-center justify-between rounded-md border border-slate-800 px-3 py-2 text-sm">
        <span className="text-slate-400">
          Aparece em <span className="font-mono text-slate-200">{formatTime(challenge.t)}</span>
        </span>
        <Button size="sm" variant="ghost" onClick={() => update({ t: Math.round(playhead) })}>
          <Timer className="h-3.5 w-3.5" />
          Mover para {formatTime(playhead)}
        </Button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Verificações automáticas</Label>
          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              update({
                checks: [
                  ...challenge.checks,
                  { kind: "selector", file: defaultFile, selector: "", message: "Novo critério" },
                ],
              })
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Adicionar
          </Button>
        </div>
        {challenge.checks.length === 0 && (
          <p className="rounded-md border border-dashed border-slate-800 p-3 text-xs text-slate-500">
            Sem verificações, o aluno só lê o desafio e decide quando continuar. Adicione critérios para o botão
            &quot;Verificar&quot; aprovar a solução.
          </p>
        )}
        {challenge.checks.map((check, index) => (
          <div key={index} className="space-y-2 rounded-md border border-slate-800 bg-[#0d0d0d] p-3">
            <div className="flex gap-2">
              <Select
                value={check.kind}
                onValueChange={(kind) =>
                  updateCheck(
                    index,
                    kind === "selector"
                      ? { kind: "selector", file: check.file, selector: "", message: check.message }
                      : { kind: "regex", file: check.file, pattern: "", message: check.message },
                  )
                }
              >
                <SelectTrigger className="h-8 flex-1 text-xs" aria-label="Tipo de verificação">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="selector">Elemento HTML existe</SelectItem>
                  <SelectItem value="regex">Código contém padrão</SelectItem>
                </SelectContent>
              </Select>
              <Select value={check.file} onValueChange={(file) => updateCheck(index, { ...check, file })}>
                <SelectTrigger className="h-8 w-32 font-mono text-xs" aria-label="Arquivo verificado">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[...new Set([...files, check.file])].map((file) => (
                    <SelectItem key={file} value={file} className="font-mono text-xs">
                      {file}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <button
                onClick={() => update({ checks: challenge.checks.filter((_, i) => i !== index) })}
                className="rounded p-1.5 text-slate-500 hover:bg-slate-800 hover:text-red-400"
                aria-label="Remover verificação"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            {check.kind === "selector" ? (
              <div className="grid grid-cols-2 gap-2">
                <Input
                  className="h-8 font-mono text-xs"
                  placeholder="seletor CSS: ul > li"
                  value={check.selector}
                  onChange={(event) => updateCheck(index, { ...check, selector: event.target.value })}
                />
                <Input
                  className="h-8 text-xs"
                  placeholder="contendo o texto (opcional)"
                  value={check.text ?? ""}
                  onChange={(event) => updateCheck(index, { ...check, text: event.target.value || undefined })}
                />
              </div>
            ) : (
              <Input
                className="h-8 font-mono text-xs"
                placeholder="expressão regular: color\s*:\s*red"
                value={check.pattern}
                onChange={(event) => updateCheck(index, { ...check, pattern: event.target.value })}
              />
            )}
            <Input
              className="h-8 text-xs"
              placeholder="Mensagem mostrada ao aluno"
              value={check.message}
              onChange={(event) => updateCheck(index, { ...check, message: event.target.value })}
            />
            {test && (
              <div className="flex gap-3 text-[11px]">
                <TestBadge ok={!test.before[index]} label={test.before[index] ? "já passa antes do desafio" : "falha antes do desafio"} />
                <TestBadge ok={test.after[index]} label={test.after[index] ? "passa na sua solução" : "não passa na sua solução"} />
              </div>
            )}
          </div>
        ))}
        {challenge.checks.length > 0 && (
          <Button size="sm" variant="outline" className="w-full" onClick={runTest}>
            <FlaskConical className="h-3.5 w-3.5" />
            Testar verificações com a sua solução
          </Button>
        )}
      </div>

      <Button variant="ghost" size="sm" className="w-full text-red-400 hover:bg-red-950/40 hover:text-red-300" onClick={onDelete}>
        <Trash2 className="h-3.5 w-3.5" />
        Excluir desafio
      </Button>
    </div>
  )
}

function TestBadge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className={ok ? "flex items-center gap-1 text-brand" : "flex items-center gap-1 text-red-400"}>
      {ok ? <CheckCircle2 className="h-3 w-3" /> : <CircleX className="h-3 w-3" />}
      {label}
    </span>
  )
}
