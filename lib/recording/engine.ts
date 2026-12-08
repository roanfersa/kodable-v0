import type { Caption, Cut, EditEvent, FileMap, Ms, Recording, RecordingEvent } from "@/lib/types"

/**
 * Motor de reprodução de uma gravação.
 *
 * Uma gravação é o estado inicial dos arquivos + uma lista de eventos com timestamp
 * (edições, troca de arquivo, execução...). O estado em qualquer instante `t` é obtido
 * aplicando, em ordem, todos os eventos com `event.t <= t`.
 */

export type PlaybackState = {
  files: FileMap
  activeFile: string
  /** Arquivos como estavam na última execução: é o que o preview mostra. */
  previewFiles: FileMap
  /** Quantas vezes o instrutor executou o código até aqui (muda a chave do preview). */
  runCount: number
  /** Posição do cursor após a última edição, para simular a digitação. */
  cursor: { file: string; pos: number } | null
}

export function initialState(recording: Pick<Recording, "initialFiles" | "initialActiveFile">): PlaybackState {
  return {
    files: { ...recording.initialFiles },
    activeFile: recording.initialActiveFile,
    previewFiles: { ...recording.initialFiles },
    runCount: 0,
    cursor: null,
  }
}

export function applyEvent(state: PlaybackState, event: RecordingEvent): PlaybackState {
  switch (event.type) {
    case "edit": {
      const current = state.files[event.file] ?? ""
      const next = current.slice(0, event.from) + event.insert + current.slice(event.to)
      return {
        ...state,
        files: { ...state.files, [event.file]: next },
        activeFile: event.file,
        cursor: { file: event.file, pos: event.from + event.insert.length },
      }
    }
    case "select":
      return { ...state, activeFile: event.file }
    case "create":
      return {
        ...state,
        files: { ...state.files, [event.file]: event.content },
        activeFile: event.file,
        cursor: { file: event.file, pos: 0 },
      }
    case "delete": {
      const files = { ...state.files }
      delete files[event.file]
      const activeFile = state.activeFile === event.file ? (Object.keys(files)[0] ?? "") : state.activeFile
      return { ...state, files, activeFile }
    }
    case "run":
      return { ...state, previewFiles: { ...state.files }, runCount: state.runCount + 1 }
  }
}

/**
 * Reprodutor incremental: avançar no tempo aplica só os eventos novos;
 * voltar no tempo recalcula a partir do início (barato para aulas de alguns minutos).
 */
export function createReplayer(recording: Pick<Recording, "initialFiles" | "initialActiveFile" | "events">) {
  let index = 0
  let state = initialState(recording)

  return {
    stateAt(t: Ms): PlaybackState {
      if (index > 0 && recording.events[index - 1].t > t) {
        index = 0
        state = initialState(recording)
      }
      while (index < recording.events.length && recording.events[index].t <= t) {
        state = applyEvent(state, recording.events[index])
        index++
      }
      return state
    },
  }
}

export function stateAt(recording: Pick<Recording, "initialFiles" | "initialActiveFile" | "events">, t: Ms) {
  return createReplayer(recording).stateAt(t)
}

/** Menor substituição que transforma `prev` em `next` (prefixo e sufixo comuns). */
export function diffText(prev: string, next: string): Pick<EditEvent, "from" | "to" | "insert"> | null {
  if (prev === next) return null
  let start = 0
  const minLength = Math.min(prev.length, next.length)
  while (start < minLength && prev.charCodeAt(start) === next.charCodeAt(start)) start++

  let endPrev = prev.length
  let endNext = next.length
  while (endPrev > start && endNext > start && prev.charCodeAt(endPrev - 1) === next.charCodeAt(endNext - 1)) {
    endPrev--
    endNext--
  }
  return { from: start, to: endPrev, insert: next.slice(start, endNext) }
}

/* ------------------------------------------------------------------ */
/* Cortes: a reprodução pula trechos removidos na edição.              */
/* ------------------------------------------------------------------ */

/** Ordena, limita à duração e funde cortes sobrepostos. */
export function normalizeCuts(cuts: Cut[], duration: Ms): Cut[] {
  const sorted = cuts
    .map((cut) => ({ ...cut, start: Math.max(0, cut.start), end: Math.min(duration, cut.end) }))
    .filter((cut) => cut.end - cut.start > 0)
    .sort((a, b) => a.start - b.start)

  const merged: Cut[] = []
  for (const cut of sorted) {
    const last = merged[merged.length - 1]
    if (last && cut.start <= last.end) {
      last.end = Math.max(last.end, cut.end)
    } else {
      merged.push({ ...cut })
    }
  }
  return merged
}

/** Se `t` cai dentro de um corte, devolve o fim do corte. */
export function skipCuts(t: Ms, cuts: Cut[]): Ms {
  for (const cut of cuts) {
    if (t >= cut.start && t < cut.end) return cut.end
  }
  return t
}

/** Duração percebida pelo aluno (sem os trechos cortados). */
export function virtualDuration(duration: Ms, cuts: Cut[]): Ms {
  return duration - cuts.reduce((sum, cut) => sum + (cut.end - cut.start), 0)
}

/** Converte o tempo real da gravação para o tempo da aula editada. */
export function realToVirtual(t: Ms, cuts: Cut[]): Ms {
  let removed = 0
  for (const cut of cuts) {
    if (t >= cut.end) removed += cut.end - cut.start
    else if (t > cut.start) removed += t - cut.start
  }
  return t - removed
}

/** Converte o tempo da aula editada para o tempo real da gravação. */
export function virtualToReal(v: Ms, cuts: Cut[]): Ms {
  let t = v
  for (const cut of cuts) {
    if (t >= cut.start) t += cut.end - cut.start
    else break
  }
  return t
}

/* ------------------------------------------------------------------ */
/* Utilidades de apresentação.                                         */
/* ------------------------------------------------------------------ */

export function captionAt(captions: Caption[], t: Ms): Caption | null {
  let current: Caption | null = null
  for (const caption of captions) {
    if (caption.t <= t && t < caption.t + caption.duration) current = caption
  }
  return current
}

/** Distribuição de eventos de edição ao longo do tempo, para desenhar a atividade na timeline. */
export function activityHistogram(events: RecordingEvent[], duration: Ms, buckets: number): number[] {
  const counts = new Array(buckets).fill(0)
  if (duration <= 0) return counts
  for (const event of events) {
    if (event.type !== "edit") continue
    const bucket = Math.min(buckets - 1, Math.floor((event.t / duration) * buckets))
    counts[bucket] += Math.max(1, event.insert.length)
  }
  const max = Math.max(1, ...counts)
  return counts.map((count) => count / max)
}

export function formatTime(ms: Ms): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}

export function formatDuration(ms: Ms): string {
  const minutes = Math.round(ms / 60000)
  if (minutes < 1) return `${Math.max(1, Math.round(ms / 1000))} s`
  return `${minutes} min`
}

export function languageOf(file: string): "html" | "css" | "javascript" | "json" | "markdown" | "text" {
  if (file.endsWith(".html") || file.endsWith(".htm")) return "html"
  if (file.endsWith(".css")) return "css"
  if (file.endsWith(".js") || file.endsWith(".mjs") || file.endsWith(".ts")) return "javascript"
  if (file.endsWith(".json")) return "json"
  if (file.endsWith(".md")) return "markdown"
  return "text"
}

export function createId(prefix: string) {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10)
  return `${prefix}_${random}`
}
