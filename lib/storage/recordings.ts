"use client"

import { createStore, del, get, set, values } from "idb-keyval"

import type { Recording } from "@/lib/types"

/**
 * Gravações e áudios ficam no IndexedDB do navegador (o projeto não tem backend).
 * Áudio é guardado como Blob, separado dos eventos, para listar aulas sem carregar mídia.
 */

const CHANGE_EVENT = "kodable:recordings-changed"

let recordingStore: ReturnType<typeof createStore> | null = null
let audioStore: ReturnType<typeof createStore> | null = null

function stores() {
  recordingStore ??= createStore("kodable-recordings", "recordings")
  audioStore ??= createStore("kodable-audio", "audio")
  return { recordingStore, audioStore }
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function onRecordingsChange(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback)
  return () => window.removeEventListener(CHANGE_EVENT, callback)
}

export async function listRecordings(): Promise<Recording[]> {
  const all = await values<Recording>(stores().recordingStore)
  return all.sort((a, b) => b.updatedAt - a.updatedAt)
}

export async function getRecording(id: string): Promise<Recording | undefined> {
  return get<Recording>(id, stores().recordingStore)
}

export async function saveRecording(recording: Recording) {
  await set(recording.id, { ...recording, updatedAt: Date.now() }, stores().recordingStore)
  notify()
}

export async function deleteRecording(id: string) {
  await del(id, stores().recordingStore)
  await del(id, stores().audioStore)
  notify()
}

export async function saveAudio(id: string, blob: Blob) {
  await set(id, blob, stores().audioStore)
}

export async function getAudio(id: string): Promise<Blob | undefined> {
  return get<Blob>(id, stores().audioStore)
}
