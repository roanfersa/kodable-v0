"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type { Ms } from "@/lib/types"

export type RecorderStatus = "idle" | "recording" | "paused" | "finished"

/**
 * Relógio de gravação + captura opcional do microfone (MediaRecorder).
 * O tempo só corre enquanto grava: pausas não entram na aula.
 */
export function useRecorder() {
  const [status, setStatus] = useState<RecorderStatus>("idle")
  const [elapsed, setElapsed] = useState<Ms>(0)
  const [level, setLevel] = useState(0)
  const [micError, setMicError] = useState<string | null>(null)

  const startedAt = useRef(0)
  const accumulated = useRef(0)
  const mediaRecorder = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])
  const stream = useRef<MediaStream | null>(null)
  const audioContext = useRef<AudioContext | null>(null)

  /** Tempo atual da gravação em ms (pode ser chamado a qualquer momento, sem re-render). */
  const now = useCallback((): Ms => {
    if (startedAt.current === 0) return accumulated.current
    return accumulated.current + (performance.now() - startedAt.current)
  }, [])

  useEffect(() => {
    if (status !== "recording") return
    const interval = setInterval(() => setElapsed(now()), 200)
    return () => clearInterval(interval)
  }, [status, now])

  const releaseMic = useCallback(() => {
    stream.current?.getTracks().forEach((track) => track.stop())
    stream.current = null
    audioContext.current?.close().catch(() => undefined)
    audioContext.current = null
    setLevel(0)
  }, [])

  useEffect(() => releaseMic, [releaseMic])

  const start = useCallback(
    async (withMic: boolean) => {
      setMicError(null)
      chunks.current = []
      if (withMic) {
        try {
          const media = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
          stream.current = media
          const recorder = new MediaRecorder(media)
          recorder.ondataavailable = (event) => event.data.size > 0 && chunks.current.push(event.data)
          recorder.start(1000)
          mediaRecorder.current = recorder

          // Medidor de volume para o instrutor saber que o microfone está captando.
          const context = new AudioContext()
          const analyser = context.createAnalyser()
          analyser.fftSize = 256
          context.createMediaStreamSource(media).connect(analyser)
          audioContext.current = context
          const data = new Uint8Array(analyser.frequencyBinCount)
          const measure = () => {
            if (!audioContext.current) return
            analyser.getByteTimeDomainData(data)
            let peak = 0
            for (const value of data) peak = Math.max(peak, Math.abs(value - 128) / 128)
            setLevel(peak)
            requestAnimationFrame(measure)
          }
          measure()
        } catch {
          setMicError("Não foi possível acessar o microfone. A aula será gravada sem áudio.")
        }
      }
      accumulated.current = 0
      startedAt.current = performance.now()
      setElapsed(0)
      setStatus("recording")
    },
    [],
  )

  const pause = useCallback(() => {
    accumulated.current = now()
    startedAt.current = 0
    if (mediaRecorder.current?.state === "recording") mediaRecorder.current.pause()
    setElapsed(accumulated.current)
    setStatus("paused")
  }, [now])

  const resume = useCallback(() => {
    startedAt.current = performance.now()
    if (mediaRecorder.current?.state === "paused") mediaRecorder.current.resume()
    setStatus("recording")
  }, [])

  /** Encerra e devolve a duração e o áudio gravado (se houver). */
  const stop = useCallback(async (): Promise<{ duration: Ms; audio: Blob | null }> => {
    const duration = Math.round(now())
    accumulated.current = duration
    startedAt.current = 0
    setStatus("finished")
    const recorder = mediaRecorder.current
    let audio: Blob | null = null
    if (recorder && recorder.state !== "inactive") {
      audio = await new Promise<Blob>((resolve) => {
        recorder.onstop = () => resolve(new Blob(chunks.current, { type: recorder.mimeType || "audio/webm" }))
        recorder.stop()
      })
    }
    mediaRecorder.current = null
    releaseMic()
    return { duration, audio: audio && audio.size > 0 ? audio : null }
  }, [now, releaseMic])

  return { status, elapsed, level, micError, now, start, pause, resume, stop }
}
