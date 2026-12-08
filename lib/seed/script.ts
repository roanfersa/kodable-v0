import { applyEvent, initialState, type PlaybackState } from "@/lib/recording/engine"
import type { Caption, Challenge, ChallengeCheck, FileMap, Ms, Recording, RecordingEvent } from "@/lib/types"

/**
 * Roteirizador de aulas de exemplo.
 *
 * As aulas que vêm com a plataforma não têm áudio: elas são "roteiros" que geram
 * exatamente os mesmos eventos que o gravador produz quando um instrutor digita,
 * mais legendas narrando o que acontece. Assim, o player trata aulas de exemplo e
 * aulas gravadas por instrutores do mesmo jeito.
 */

type Position = { after: string; nth?: number } | { before: string; nth?: number } | "end" | "start" | number

type TypeOptions = {
  at?: Position
  /** Caracteres por segundo (padrão 14). */
  cps?: number
}

type ChallengeInput = {
  title: string
  description: string
  hint?: string
  checks: ChallengeCheck[]
}

/** Gerador pseudoaleatório determinístico: a aula é idêntica em todo carregamento. */
function seededRandom(seed: number) {
  let value = seed
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296
    return value / 4294967296
  }
}

function readingTime(text: string): Ms {
  return Math.max(2200, text.length * 55)
}

export function lessonScript(initialFiles: FileMap, initialActiveFile = Object.keys(initialFiles)[0]) {
  const events: RecordingEvent[] = []
  const captions: Caption[] = []
  const challenges: Challenge[] = []
  let state: PlaybackState = initialState({ initialFiles, initialActiveFile })
  let now: Ms = 800
  const random = seededRandom(42)

  function push(event: RecordingEvent) {
    events.push(event)
    state = applyEvent(state, event)
  }

  function locate(file: string, at: Position = "end"): number {
    const content = state.files[file] ?? ""
    if (at === "end") return content.length
    if (at === "start") return 0
    if (typeof at === "number") return at
    const anchor = "after" in at ? at.after : at.before
    let index = -1
    for (let i = 0; i < (at.nth ?? 1); i++) {
      index = content.indexOf(anchor, index + 1)
      if (index === -1) throw new Error(`Âncora "${anchor}" não encontrada em ${file}`)
    }
    return "after" in at ? index + anchor.length : index
  }

  const api = {
    /** Tempo atual do roteiro, em ms. */
    get now() {
      return now
    },

    wait(ms: Ms) {
      now += ms
      return api
    },

    /** Legenda que ocupa a tela pelo tempo de leitura e avança o relógio. */
    say(text: string, duration = readingTime(text)) {
      captions.push({ id: `cap_${captions.length + 1}`, t: now, duration, text })
      now += duration
      return api
    },

    /** Legenda exibida enquanto as ações de `actions` acontecem (narração durante a digitação). */
    sayWhile(text: string, actions: () => void) {
      const start = now
      const caption: Caption = { id: `cap_${captions.length + 1}`, t: start, duration: 0, text }
      captions.push(caption)
      actions()
      const minimum = readingTime(text)
      if (now - start < minimum) now = start + minimum
      caption.duration = now - start + 400
      return api
    },

    select(file: string) {
      if (state.activeFile !== file) {
        push({ type: "select", t: now, file })
        now += 600
      }
      return api
    },

    create(file: string, content = "") {
      push({ type: "create", t: now, file, content })
      now += 700
      return api
    },

    /** Digita `text` caractere a caractere, como um instrutor faria. */
    type(file: string, text: string, options: TypeOptions = {}) {
      api.select(file)
      const cps = options.cps ?? 14
      let position = locate(file, options.at)
      for (let i = 0; i < text.length; i++) {
        const char = text[i]
        push({ type: "edit", t: Math.round(now), file, from: position, to: position, insert: char })
        position += 1
        const isIndent = char === " " && (text[i - 1] === " " || text[i - 1] === "\n")
        const base = 1000 / cps
        now += isIndent ? base * 0.25 : base * (0.6 + random() * 0.8)
        if (char === "\n") now += 120
      }
      now += 350
      return api
    },

    /** Apaga um trecho existente (seleciona e remove de uma vez, como um "ctrl+shift+←"). */
    remove(file: string, text: string) {
      api.select(file)
      const from = locate(file, { before: text })
      push({ type: "edit", t: now, file, from, to: from + text.length, insert: "" })
      now += 500
      return api
    },

    /** Substitui um trecho: apaga e digita o novo conteúdo no mesmo lugar. */
    replace(file: string, find: string, replacement: string, cps?: number) {
      api.select(file)
      const from = locate(file, { before: find })
      push({ type: "edit", t: now, file, from, to: from + find.length, insert: "" })
      now += 400
      return api.type(file, replacement, { at: from, cps })
    },

    /** Simula o clique em "Executar": o preview passa a mostrar o código atual. */
    run() {
      push({ type: "run", t: now })
      now += 900
      return api
    },

    /** A aula pausa neste ponto e o aluno resolve o desafio no próprio código. */
    challenge(input: ChallengeInput) {
      challenges.push({ id: `ch_${challenges.length + 1}`, t: now, ...input })
      now += 1200
      return api
    },

    build(meta: { id: string; title: string; description: string; author?: string }): Recording {
      return {
        id: meta.id,
        title: meta.title,
        description: meta.description,
        author: meta.author ?? "Rafael Mendes",
        createdAt: Date.UTC(2025, 5, 1),
        updatedAt: Date.UTC(2025, 5, 1),
        status: "published",
        initialFiles,
        initialActiveFile,
        events,
        duration: Math.round(now + 1500),
        challenges,
        captions,
        cuts: [],
        hasAudio: false,
      }
    },
  }

  return api
}
