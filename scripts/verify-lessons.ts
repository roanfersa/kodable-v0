/**
 * Valida as aulas roteirizadas:
 * - toda aula referenciada em `courses.ts` existe;
 * - no momento em que cada desafio aparece, as verificações ainda NÃO passam
 *   (o desafio não pode estar resolvido de graça);
 * - na solução do instrutor (estado logo antes do próximo desafio, ou no fim da aula)
 *   as verificações passam.
 *
 * Uso: pnpm verify:lessons
 */
import { DOMParser } from "linkedom"

import { evaluateChallenge } from "../lib/challenges"
import { stateAt } from "../lib/recording/engine"
import { courses } from "../lib/seed/courses"
import { seedLessons } from "../lib/seed/lessons"

;(globalThis as unknown as { DOMParser: typeof DOMParser }).DOMParser = DOMParser

let failures = 0
const fail = (message: string) => {
  failures++
  console.error(`  ✗ ${message}`)
}

for (const course of courses) {
  for (const courseModule of course.modules) {
    for (const id of courseModule.lessonIds) {
      if (!seedLessons[id]) fail(`${course.id}/${courseModule.id}: aula "${id}" não existe`)
    }
  }
}

for (const lesson of Object.values(seedLessons)) {
  console.log(`${lesson.id} — ${(lesson.duration / 1000).toFixed(0)}s, ${lesson.events.length} eventos, ${lesson.challenges.length} desafios`)
  const sorted = lesson.events.every((event, i, all) => i === 0 || all[i - 1].t <= event.t)
  if (!sorted) fail("eventos fora de ordem")

  lesson.challenges.forEach((challenge, i) => {
    const before = evaluateChallenge(challenge, stateAt(lesson, challenge.t).files)
    if (before.every((r) => r.passed)) fail(`"${challenge.title}": já passa antes do aluno fazer algo`)

    const next = lesson.challenges[i + 1]
    const solutionTime = next ? next.t - 1 : lesson.duration
    const after = evaluateChallenge(challenge, stateAt(lesson, solutionTime).files)
    for (const r of after) if (!r.passed) fail(`"${challenge.title}": a solução do instrutor não passa em "${r.check.message}"`)
  })
}

if (failures) {
  console.error(`\n${failures} problema(s) encontrado(s).`)
  process.exit(1)
}
console.log("\nTodas as aulas estão consistentes.")
