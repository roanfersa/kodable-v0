"use client"

import { useMemo, useRef, useState } from "react"
import { Captions, Scissors, X, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { activityHistogram, formatTime, normalizeCuts } from "@/lib/recording/engine"
import type { Ms, Recording } from "@/lib/types"
import { cn } from "@/lib/utils"

type TimelineProps = {
  recording: Recording
  time: Ms
  onSeek: (t: Ms) => void
  onCut: (start: Ms, end: Ms) => void
  onRemoveCut: (id: string) => void
  selectedId: string | null
  onSelect: (kind: "challenge" | "caption", id: string) => void
}

const BUCKETS = 160

/**
 * Timeline em tempo real da gravação (incluindo trechos cortados, mostrados hachurados).
 * Arraste sobre a faixa de atividade para selecionar um trecho e cortá-lo.
 */
export function Timeline({ recording, time, onSeek, onCut, onRemoveCut, selectedId, onSelect }: TimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [selection, setSelection] = useState<{ start: Ms; end: Ms } | null>(null)
  const dragStart = useRef<Ms | null>(null)
  const duration = Math.max(1, recording.duration)
  const histogram = useMemo(() => activityHistogram(recording.events, duration, BUCKETS), [recording.events, duration])
  const cuts = useMemo(() => normalizeCuts(recording.cuts, duration), [recording.cuts, duration])
  const pct = (t: Ms) => `${(t / duration) * 100}%`

  const timeAt = (clientX: number) => {
    const rect = trackRef.current!.getBoundingClientRect()
    return Math.round(Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)) * duration)
  }

  const tickStep = duration > 240_000 ? 30_000 : duration > 90_000 ? 15_000 : duration > 30_000 ? 5_000 : 2_000
  const ticks = Array.from({ length: Math.floor(duration / tickStep) + 1 }, (_, i) => i * tickStep)
  const selectionLength = selection ? selection.end - selection.start : 0

  return (
    <div className="shrink-0 border-t border-slate-800 bg-[#0a0a0a] px-4 pb-3 pt-2">
      <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
        <span className="font-medium uppercase tracking-wide text-slate-300">Timeline</span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-sm bg-brand/70" /> digitação
        </span>
        <span className="flex items-center gap-1">
          <Zap className="h-3 w-3 fill-yellow-400 text-yellow-400" /> desafio
        </span>
        <span className="flex items-center gap-1">
          <Captions className="h-3 w-3 text-sky-400" /> legenda
        </span>
        <span className="flex items-center gap-1">
          <span className="cut-stripes h-2 w-3 rounded-sm" /> cortado
        </span>
        <span className="ml-auto">
          {selection && selectionLength > 300 ? (
            <span className="flex items-center gap-2">
              Seleção: {formatTime(selection.start)} – {formatTime(selection.end)}
              <Button
                size="sm"
                variant="outline"
                className="h-7 border-red-800 text-red-300 hover:bg-red-950/50"
                onClick={() => {
                  onCut(selection.start, selection.end)
                  setSelection(null)
                }}
              >
                <Scissors className="h-3.5 w-3.5" />
                Cortar trecho
              </Button>
              <button className="rounded p-1 hover:bg-slate-800" onClick={() => setSelection(null)} aria-label="Limpar seleção">
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ) : (
            "Clique para navegar · arraste na faixa verde para selecionar um trecho"
          )}
        </span>
      </div>

      <div className="relative select-none" ref={trackRef}>
        {/* Régua */}
        <div className="relative h-4 text-[10px] text-slate-500">
          {ticks.map((tick) => (
            <span key={tick} className="absolute -translate-x-1/2 font-mono" style={{ left: pct(tick) }}>
              {formatTime(tick)}
            </span>
          ))}
        </div>

        {/* Atividade + cortes + seleção */}
        <div
          className="relative mt-1 flex h-14 cursor-crosshair items-end gap-px overflow-hidden rounded-md bg-slate-900/80"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            const t = timeAt(event.clientX)
            dragStart.current = t
            setSelection(null)
            onSeek(t)
          }}
          onPointerMove={(event) => {
            if (dragStart.current === null || event.buttons !== 1) return
            const t = timeAt(event.clientX)
            const start = Math.min(dragStart.current, t)
            const end = Math.max(dragStart.current, t)
            setSelection({ start, end })
          }}
          onPointerUp={() => (dragStart.current = null)}
        >
          {histogram.map((value, index) => (
            <div key={index} className="flex-1 rounded-t-sm bg-brand/60" style={{ height: `${Math.max(3, value * 100)}%` }} />
          ))}
          {cuts.map((cut) => (
            <div
              key={cut.id}
              className="cut-stripes group absolute inset-y-0 border-x border-red-500/60"
              style={{ left: pct(cut.start), width: pct(cut.end - cut.start) }}
            >
              <button
                className="absolute right-0.5 top-0.5 hidden rounded bg-black/70 p-0.5 text-red-200 group-hover:block"
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => onRemoveCut(cut.id)}
                aria-label="Desfazer corte"
                title="Desfazer corte"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          {selection && (
            <div
              className="pointer-events-none absolute inset-y-0 border-x-2 border-white/80 bg-white/15"
              style={{ left: pct(selection.start), width: pct(selection.end - selection.start) }}
            />
          )}
        </div>

        {/* Legendas e desafios */}
        <div className="relative mt-1 h-6">
          {recording.captions.map((caption) => (
            <button
              key={caption.id}
              onClick={() => {
                onSelect("caption", caption.id)
                onSeek(caption.t)
              }}
              title={caption.text}
              className={cn(
                "absolute top-0.5 h-2 rounded-full",
                selectedId === caption.id ? "bg-sky-300" : "bg-sky-500/60 hover:bg-sky-400",
              )}
              style={{ left: pct(caption.t), width: `max(4px, ${pct(caption.duration)})` }}
            />
          ))}
          {recording.challenges.map((challenge) => (
            <button
              key={challenge.id}
              onClick={() => {
                onSelect("challenge", challenge.id)
                onSeek(challenge.t)
              }}
              title={challenge.title}
              className={cn(
                "absolute top-0 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#0a0a0a]",
                selectedId === challenge.id ? "bg-yellow-200 ring-2 ring-yellow-400" : "bg-yellow-400 hover:bg-yellow-300",
              )}
              style={{ left: pct(challenge.t) }}
            >
              <Zap className="h-3 w-3 fill-black text-black" />
            </button>
          ))}
        </div>

        {/* Cabeça de reprodução */}
        <div className="pointer-events-none absolute bottom-0 top-4 w-0.5 bg-red-500" style={{ left: pct(time) }}>
          <div className="absolute -left-[5px] -top-1 h-3 w-3 rounded-full bg-red-500" />
        </div>
      </div>
    </div>
  )
}
