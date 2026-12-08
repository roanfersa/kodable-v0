"use client"

import { useEffect, useMemo, useState } from "react"

import { normalizeCuts, virtualDuration } from "@/lib/recording/engine"
import { courses } from "@/lib/seed/courses"
import { seedLessons } from "@/lib/seed/lessons"
import { getAudio, getRecording, listRecordings, onRecordingsChange } from "@/lib/storage/recordings"
import type { Course, CourseModule, Recording } from "@/lib/types"

/**
 * Catálogo = cursos fixos + aulas roteirizadas + aulas que instrutores publicaram
 * neste navegador (IndexedDB). As telas consomem tudo pelo mesmo formato.
 */

export type LessonSummary = {
  id: string
  title: string
  description: string
  author: string
  duration: number
  challenges: number
  source: "seed" | "instructor"
  courseId: string
  moduleId: string
}

export type ResolvedModule = CourseModule & { lessons: LessonSummary[] }
export type ResolvedCourse = Omit<Course, "modules"> & { modules: ResolvedModule[]; lessonCount: number; totalDuration: number }

export function summarize(recording: Recording, courseId: string, moduleId: string): LessonSummary {
  return {
    id: recording.id,
    title: recording.title,
    description: recording.description,
    author: recording.author,
    duration: virtualDuration(recording.duration, normalizeCuts(recording.cuts, recording.duration)),
    challenges: recording.challenges.length,
    source: recording.id in seedLessons ? "seed" : "instructor",
    courseId,
    moduleId,
  }
}

export function resolveCourse(course: Course, published: Recording[]): ResolvedCourse {
  const modules = course.modules.map((module) => {
    const seeded = module.lessonIds
      .map((id) => seedLessons[id])
      .filter(Boolean)
      .map((lesson) => summarize(lesson, course.id, module.id))
    const extra = published
      .filter((recording) => recording.courseId === course.id && recording.moduleId === module.id)
      .sort((a, b) => a.createdAt - b.createdAt)
      .map((recording) => summarize(recording, course.id, module.id))
    return { ...module, lessons: [...seeded, ...extra] }
  })
  const lessons = modules.flatMap((module) => module.lessons)
  return {
    ...course,
    modules,
    lessonCount: lessons.length,
    totalDuration: lessons.reduce((sum, lesson) => sum + lesson.duration, 0),
  }
}

/** Gravações do IndexedDB, atualizadas quando alguém salva/publica/apaga. */
export function useRecordings() {
  const [recordings, setRecordings] = useState<Recording[] | null>(null)

  useEffect(() => {
    let active = true
    const load = () =>
      listRecordings()
        .then((all) => active && setRecordings(all))
        .catch(() => active && setRecordings([]))
    load()
    const unsubscribe = onRecordingsChange(load)
    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  return recordings
}

export function useCatalog() {
  const recordings = useRecordings()
  return useMemo(() => {
    const published = (recordings ?? []).filter((recording) => recording.status === "published")
    const resolved = courses.map((course) => resolveCourse(course, published))
    const lessons = resolved.flatMap((course) => course.modules.flatMap((module) => module.lessons))
    return { loading: recordings === null, courses: resolved, lessons }
  }, [recordings])
}

export type LoadedLesson = {
  recording: Recording
  audio: Blob | null
}

/** Carrega uma aula pelo id: primeiro as roteirizadas, depois o IndexedDB. */
export function useLesson(id: string | undefined) {
  const [state, setState] = useState<{ status: "loading" | "ready" | "missing"; lesson?: LoadedLesson }>(() =>
    id && seedLessons[id] ? { status: "ready", lesson: { recording: seedLessons[id], audio: null } } : { status: "loading" },
  )

  useEffect(() => {
    if (!id || seedLessons[id]) return
    let active = true
    ;(async () => {
      const recording = await getRecording(id)
      if (!active) return
      if (!recording) return setState({ status: "missing" })
      const audio = recording.hasAudio ? ((await getAudio(id)) ?? null) : null
      if (active) setState({ status: "ready", lesson: { recording, audio } })
    })().catch(() => active && setState({ status: "missing" }))
    return () => {
      active = false
    }
  }, [id])

  return state
}

/** Curso/módulo de uma aula e a próxima aula da sequência (para "Próxima aula"). */
export function locateLesson(catalog: ResolvedCourse[], lessonId: string) {
  for (const course of catalog) {
    const ordered = course.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })))
    const index = ordered.findIndex((entry) => entry.lesson.id === lessonId)
    if (index !== -1) {
      return {
        course,
        module: ordered[index].module,
        lesson: ordered[index].lesson,
        position: index + 1,
        total: ordered.length,
        next: ordered[index + 1]?.lesson ?? null,
      }
    }
  }
  return null
}
