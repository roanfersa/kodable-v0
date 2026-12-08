"use client"

import { useSyncExternalStore } from "react"

import type { Ms } from "@/lib/types"

/**
 * Progresso do aluno, salvo no localStorage por usuário (ou "visitante").
 * Usa useSyncExternalStore para que todas as telas reflitam a mudança na hora.
 */

export type ActivityItem = {
  kind: "lesson" | "challenge"
  lessonId: string
  label: string
  at: number
}

export type Progress = {
  completed: Record<string, number>
  challenges: Record<string, string[]>
  positions: Record<string, Ms>
  lastLessonId?: string
  activity: ActivityItem[]
}

const EMPTY: Progress = { completed: {}, challenges: {}, positions: {}, activity: [] }
const CHANGE_EVENT = "kodable:progress-changed"

let owner = "guest"
let cache: { key: string; raw: string | null; value: Progress } | null = null

function storageKey() {
  return `kodable:progress:${owner}`
}

/** Define de quem é o progresso lido/gravado (chamado pelo AuthProvider). */
export function setProgressOwner(email: string | null) {
  owner = email ?? "guest"
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

function read(): Progress {
  const key = storageKey()
  const raw = localStorage.getItem(key)
  if (cache && cache.key === key && cache.raw === raw) return cache.value
  let value = EMPTY
  try {
    value = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY
  } catch {
    value = EMPTY
  }
  cache = { key, raw, value }
  return value
}

function write(update: (progress: Progress) => Progress) {
  const next = update(read())
  localStorage.setItem(storageKey(), JSON.stringify(next))
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY)
}

function withActivity(progress: Progress, item: ActivityItem): ActivityItem[] {
  return [item, ...progress.activity].slice(0, 30)
}

export const progressActions = {
  savePosition(lessonId: string, position: Ms) {
    write((p) => ({ ...p, lastLessonId: lessonId, positions: { ...p.positions, [lessonId]: position } }))
  },

  completeLesson(lessonId: string, title: string) {
    write((p) => {
      if (p.completed[lessonId]) return { ...p, lastLessonId: lessonId }
      return {
        ...p,
        lastLessonId: lessonId,
        completed: { ...p.completed, [lessonId]: Date.now() },
        activity: withActivity(p, { kind: "lesson", lessonId, label: title, at: Date.now() }),
      }
    })
  },

  solveChallenge(lessonId: string, challengeId: string, title: string) {
    write((p) => {
      const solved = p.challenges[lessonId] ?? []
      if (solved.includes(challengeId)) return p
      return {
        ...p,
        challenges: { ...p.challenges, [lessonId]: [...solved, challengeId] },
        activity: withActivity(p, { kind: "challenge", lessonId, label: title, at: Date.now() }),
      }
    })
  },

  reset() {
    write(() => EMPTY)
  },
}
