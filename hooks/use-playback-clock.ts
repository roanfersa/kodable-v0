"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { skipCuts } from "@/lib/recording/engine"
import type { Cut, Ms } from "@/lib/types"

type ClockOptions = {
  /** Duração real da gravação. */
  duration: Ms
  /** Cortes já normalizados: a reprodução pula esses trechos. */
  cuts: Cut[]
  /** Áudio da gravação, se houver. Quando existe, ele dita o tempo. */
  audio: Blob | null
  /** Instantes em que a reprodução deve parar sozinha (desafios). */
  stops: Ms[]
  onStop?: (t: Ms) => void
  onEnded?: () => void
  initialTime?: Ms
}

/**
 * Relógio da aula. Sem áudio, avança com requestAnimationFrame; com áudio, segue o
 * `currentTime` do elemento de áudio (e assume o controle se o áudio acabar antes).
 * Cortes são pulados e "paradas" pausam a aula exatamente no instante do desafio.
 */
export function usePlaybackClock({ duration, cuts, audio, stops, onStop, onEnded, initialTime = 0 }: ClockOptions) {
  const [time, setTime] = useState<Ms>(() => skipCuts(initialTime, cuts))
  const [playing, setPlaying] = useState(false)
  const [rate, setRateState] = useState(1)
  const [volume, setVolumeState] = useState(0.9)
  const [muted, setMuted] = useState(false)

  const timeRef = useRef(time)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const callbacks = useRef({ onStop, onEnded, stops, cuts, duration })

  useEffect(() => {
    callbacks.current = { onStop, onEnded, stops, cuts, duration }
  }, [onStop, onEnded, stops, cuts, duration])

  // Prepara o elemento de áudio a partir do Blob salvo no IndexedDB.
  useEffect(() => {
    if (!audio) {
      audioRef.current = null
      return
    }
    const url = URL.createObjectURL(audio)
    const element = new Audio(url)
    element.preload = "auto"
    element.currentTime = timeRef.current / 1000
    audioRef.current = element
    return () => {
      element.pause()
      URL.revokeObjectURL(url)
      audioRef.current = null
    }
  }, [audio])

  useEffect(() => {
    const element = audioRef.current
    if (!element) return
    element.volume = volume
    element.muted = muted
    element.playbackRate = rate
  }, [volume, muted, rate, audio])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    setPlaying(false)
  }, [])

  const play = useCallback(() => {
    const { duration } = callbacks.current
    if (timeRef.current >= duration - 50) {
      timeRef.current = skipCuts(0, callbacks.current.cuts)
      setTime(timeRef.current)
    }
    const element = audioRef.current
    if (element && timeRef.current / 1000 < (element.duration || Infinity)) {
      element.currentTime = timeRef.current / 1000
      element.play().catch(() => undefined)
    }
    setPlaying(true)
  }, [])

  const seek = useCallback((t: Ms) => {
    const { duration, cuts } = callbacks.current
    const next = Math.min(duration, Math.max(0, skipCuts(t, cuts)))
    timeRef.current = next
    setTime(next)
    if (audioRef.current) audioRef.current.currentTime = next / 1000
  }, [])

  useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = performance.now()

    const tick = (now: number) => {
      const { duration, cuts, stops, onStop, onEnded } = callbacks.current
      const element = audioRef.current
      const previous = timeRef.current
      let next: Ms

      if (element && !element.paused && !element.ended) next = element.currentTime * 1000
      else next = previous + (now - last) * rate
      last = now

      const skipped = skipCuts(next, cuts)
      if (skipped !== next) {
        next = skipped
        if (element) element.currentTime = next / 1000
      }

      const stop = stops.find((s) => previous < s && s <= next)
      if (stop !== undefined) {
        timeRef.current = stop
        setTime(stop)
        element?.pause()
        setPlaying(false)
        onStop?.(stop)
        return
      }

      if (next >= duration) {
        timeRef.current = duration
        setTime(duration)
        element?.pause()
        setPlaying(false)
        onEnded?.()
        return
      }

      timeRef.current = next
      setTime(next)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, rate])

  return {
    time,
    playing,
    play,
    pause,
    toggle: () => (playing ? pause() : play()),
    seek,
    rate,
    setRate: setRateState,
    volume,
    setVolume: setVolumeState,
    muted,
    setMuted,
    hasAudio: !!audio,
  }
}

export type PlaybackClock = ReturnType<typeof usePlaybackClock>
