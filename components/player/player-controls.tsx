"use client"

import { useRef, useState } from "react"
import { Captions, Pause, Play, RotateCcw, Settings2, Volume1, Volume2, VolumeX, Zap } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Slider } from "@/components/ui/slider"
import type { PlaybackClock } from "@/hooks/use-playback-clock"
import { formatTime, realToVirtual, virtualToReal } from "@/lib/recording/engine"
import type { Challenge, Cut, Ms } from "@/lib/types"
import { cn } from "@/lib/utils"

type PlayerControlsProps = {
  clock: PlaybackClock
  duration: Ms
  cuts: Cut[]
  challenges: Challenge[]
  solvedChallenges: string[]
  showCaptions: boolean
  onToggleCaptions: (value: boolean) => void
  hasCaptions: boolean
}

const RATES = [0.75, 1, 1.25, 1.5, 2]

export function PlayerControls({
  clock,
  duration,
  cuts,
  challenges,
  solvedChallenges,
  showCaptions,
  onToggleCaptions,
  hasCaptions,
}: PlayerControlsProps) {
  const barRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<number | null>(null)
  const totalVirtual = realToVirtual(duration, cuts)
  const currentVirtual = realToVirtual(clock.time, cuts)
  const progress = totalVirtual > 0 ? (currentVirtual / totalVirtual) * 100 : 0

  const ratioFromEvent = (clientX: number) => {
    const rect = barRef.current!.getBoundingClientRect()
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  }

  const seekToRatio = (ratio: number) => clock.seek(virtualToReal(ratio * totalVirtual, cuts))

  const VolumeIcon = clock.muted || clock.volume === 0 ? VolumeX : clock.volume < 0.5 ? Volume1 : Volume2

  return (
    <div className="flex h-14 shrink-0 items-center gap-3 border-t border-slate-800 bg-[#0a0a0a] px-3">
      <button
        onClick={clock.toggle}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-black transition-transform hover:scale-105"
        aria-label={clock.playing ? "Pausar" : "Reproduzir"}
        title={clock.playing ? "Pausar (espaço)" : "Reproduzir (espaço)"}
      >
        {clock.playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
      </button>
      <button
        onClick={() => clock.seek(0)}
        className="rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
        aria-label="Voltar ao início"
        title="Voltar ao início"
      >
        <RotateCcw className="h-4 w-4" />
      </button>

      <span className="w-24 shrink-0 text-center font-mono text-xs tabular-nums text-slate-400">
        {formatTime(currentVirtual)} / {formatTime(totalVirtual)}
      </span>

      <div
        ref={barRef}
        role="slider"
        aria-label="Linha do tempo da aula"
        aria-valuemin={0}
        aria-valuemax={Math.round(totalVirtual / 1000)}
        aria-valuenow={Math.round(currentVirtual / 1000)}
        tabIndex={0}
        className="group relative flex h-8 flex-1 cursor-pointer items-center"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          seekToRatio(ratioFromEvent(event.clientX))
        }}
        onPointerMove={(event) => {
          setHover(ratioFromEvent(event.clientX))
          if (event.buttons === 1) seekToRatio(ratioFromEvent(event.clientX))
        }}
        onPointerLeave={() => setHover(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") clock.seek(clock.time + 5000)
          if (event.key === "ArrowLeft") clock.seek(clock.time - 5000)
        }}
      >
        <div className="relative h-1.5 w-full rounded-full bg-slate-800 transition-[height] group-hover:h-2">
          <div className="absolute inset-y-0 left-0 rounded-full bg-brand" style={{ width: `${progress}%` }} />
          {challenges.map((challenge) => {
            const left = (realToVirtual(challenge.t, cuts) / totalVirtual) * 100
            const solved = solvedChallenges.includes(challenge.id)
            return (
              <div
                key={challenge.id}
                className={cn(
                  "absolute top-1/2 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0a0a0a]",
                  solved ? "bg-brand" : "bg-yellow-400",
                )}
                style={{ left: `${left}%` }}
                title={`Desafio: ${challenge.title}`}
              >
                <Zap className="h-2.5 w-2.5 fill-black text-black" />
              </div>
            )
          })}
          <div
            className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow transition-opacity group-hover:opacity-100"
            style={{ left: `${progress}%` }}
          />
        </div>
        {hover !== null && (
          <div
            className="pointer-events-none absolute -top-6 -translate-x-1/2 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-200"
            style={{ left: `${hover * 100}%` }}
          >
            {formatTime(hover * totalVirtual)}
          </div>
        )}
      </div>

      {clock.hasAudio && (
        <div className="hidden items-center gap-2 sm:flex">
          <button
            onClick={() => clock.setMuted(!clock.muted)}
            className="rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            aria-label={clock.muted ? "Ativar som" : "Silenciar"}
          >
            <VolumeIcon className="h-4 w-4" />
          </button>
          <Slider
            className="w-20"
            value={[clock.muted ? 0 : clock.volume * 100]}
            max={100}
            step={1}
            aria-label="Volume"
            onValueChange={([value]) => {
              clock.setVolume(value / 100)
              clock.setMuted(value === 0)
            }}
          />
        </div>
      )}

      {hasCaptions && (
        <button
          onClick={() => onToggleCaptions(!showCaptions)}
          className={cn(
            "rounded p-1.5 hover:bg-slate-800",
            showCaptions ? "text-brand" : "text-slate-500 hover:text-slate-200",
          )}
          aria-pressed={showCaptions}
          aria-label="Legendas"
          title="Legendas"
        >
          <Captions className="h-4 w-4" />
        </button>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger
          className="flex items-center gap-1 rounded px-2 py-1.5 text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          aria-label="Configurações de reprodução"
        >
          <Settings2 className="h-4 w-4" />
          <span className="font-mono">{clock.rate}x</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>Velocidade</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={String(clock.rate)} onValueChange={(value) => clock.setRate(Number(value))}>
            {RATES.map((rate) => (
              <DropdownMenuRadioItem key={rate} value={String(rate)}>
                {rate}x
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          {hasCaptions && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={showCaptions} onCheckedChange={(value) => onToggleCaptions(!!value)}>
                Mostrar legendas
              </DropdownMenuCheckboxItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
