"use client"

import { useState } from "react"
import { CheckCircle2, ChevronDown, CircleX, Lightbulb, PartyPopper, Play, X, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { CheckResult } from "@/lib/challenges"
import type { Challenge } from "@/lib/types"
import { cn } from "@/lib/utils"

type ChallengePanelProps = {
  challenge: Challenge
  results: CheckResult[] | null
  onCheck: () => void
  onContinue: () => void
  onDismiss: () => void
}

export function ChallengePanel({ challenge, results, onCheck, onContinue, onDismiss }: ChallengePanelProps) {
  const [showHint, setShowHint] = useState(false)
  const passed = !!results && results.length > 0 && results.every((result) => result.passed)

  return (
    <div
      role="dialog"
      aria-label={`Desafio: ${challenge.title}`}
      className={cn(
        "absolute bottom-4 right-4 z-20 w-[min(380px,calc(100%-2rem))] overflow-hidden rounded-xl border bg-[#141414]/95 shadow-2xl backdrop-blur",
        passed ? "border-brand/60" : "border-yellow-400/40",
      )}
    >
      <div className={cn("flex items-center gap-2 px-4 py-2.5", passed ? "bg-brand/10" : "bg-yellow-400/10")}>
        {passed ? <PartyPopper className="h-4 w-4 text-brand" /> : <Zap className="h-4 w-4 fill-yellow-400 text-yellow-400" />}
        <span className={cn("text-xs font-semibold uppercase tracking-wide", passed ? "text-brand" : "text-yellow-300")}>
          {passed ? "Desafio concluído!" : "Desafio"}
        </span>
        <button
          onClick={onDismiss}
          className="ml-auto rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
          aria-label="Minimizar desafio"
          title="Esconder (o desafio continua disponível no botão de raio)"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="space-y-3 px-4 py-3">
        <h3 className="font-semibold text-slate-100">{challenge.title}</h3>
        <p className="text-sm leading-relaxed text-slate-300">{challenge.description}</p>

        {challenge.hint && (
          <div>
            <button
              onClick={() => setShowHint((value) => !value)}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showHint ? "Esconder dica" : "Ver dica"}
              <ChevronDown className={cn("h-3 w-3 transition-transform", showHint && "rotate-180")} />
            </button>
            {showHint && <p className="mt-1.5 rounded-md bg-slate-900 px-3 py-2 text-xs text-slate-300">{challenge.hint}</p>}
          </div>
        )}

        {results && (
          <ul className="space-y-1.5 rounded-md border border-slate-800 bg-[#0d0d0d] p-2.5">
            {results.map((result, index) => (
              <li key={index} className="flex items-start gap-2 text-xs">
                {result.passed ? (
                  <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0 text-brand" />
                ) : (
                  <CircleX className="mt-px h-3.5 w-3.5 shrink-0 text-red-400" />
                )}
                <span className={result.passed ? "text-slate-300" : "text-slate-400"}>{result.check.message}</span>
              </li>
            ))}
            {challenge.checks.length === 0 && (
              <li className="text-xs text-slate-400">Este desafio não tem verificação automática.</li>
            )}
          </ul>
        )}

        <p className="text-xs text-slate-500">
          Edite o código ao lado e execute para testar. Ao continuar, a aula volta para o código do instrutor.
        </p>
      </div>

      <div className="flex gap-2 border-t border-slate-800 px-4 py-3">
        {passed ? (
          <Button className="flex-1" onClick={onContinue}>
            <Play className="h-4 w-4 fill-current" />
            Continuar aula
          </Button>
        ) : (
          <>
            <Button className="flex-1" onClick={onCheck}>
              <CheckCircle2 className="h-4 w-4" />
              Verificar
            </Button>
            <Button variant="outline" onClick={onContinue} title="Continua a aula e mostra como o instrutor resolveu">
              Ver solução
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
