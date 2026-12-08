/** Arquivos de um projeto: caminho → conteúdo. Pastas existem implicitamente nos caminhos. */
export type FileMap = Record<string, string>

/** Tempo em milissegundos desde o início da gravação ("tempo real" da gravação, sem cortes). */
export type Ms = number

export type EditEvent = {
  type: "edit"
  t: Ms
  file: string
  /** Substitui o intervalo [from, to) do arquivo por `insert`. */
  from: number
  to: number
  insert: string
}

export type SelectFileEvent = { type: "select"; t: Ms; file: string }
export type CreateFileEvent = { type: "create"; t: Ms; file: string; content: string }
export type DeleteFileEvent = { type: "delete"; t: Ms; file: string }
/** O instrutor clicou em "Executar": o preview é atualizado com o estado atual. */
export type RunEvent = { type: "run"; t: Ms }

export type RecordingEvent = EditEvent | SelectFileEvent | CreateFileEvent | DeleteFileEvent | RunEvent

/**
 * Verificações automáticas de um desafio, avaliadas sobre os arquivos do aluno.
 * - `selector`: procura um elemento no HTML (opcionalmente contendo um texto).
 * - `regex`: testa uma expressão regular contra um arquivo.
 */
export type ChallengeCheck =
  | { kind: "selector"; file: string; selector: string; text?: string; message: string }
  | { kind: "regex"; file: string; pattern: string; flags?: string; message: string }

export type Challenge = {
  id: string
  /** Momento da gravação em que a aula pausa e o desafio aparece. */
  t: Ms
  title: string
  description: string
  hint?: string
  checks: ChallengeCheck[]
}

export type Caption = {
  id: string
  t: Ms
  /** Por quanto tempo a legenda fica na tela. */
  duration: Ms
  text: string
}

/** Trecho removido na edição. A reprodução pula o intervalo, mas o código continua evoluindo. */
export type Cut = { id: string; start: Ms; end: Ms }

export type RecordingStatus = "draft" | "published"

export type Recording = {
  id: string
  title: string
  description: string
  author: string
  createdAt: number
  updatedAt: number
  status: RecordingStatus
  /** Curso e módulo em que a aula foi publicada. */
  courseId?: string
  moduleId?: string
  initialFiles: FileMap
  initialActiveFile: string
  events: RecordingEvent[]
  /** Duração total da gravação, sem descontar cortes. */
  duration: Ms
  challenges: Challenge[]
  captions: Caption[]
  cuts: Cut[]
  /** Há uma faixa de áudio salva no IndexedDB para esta gravação. */
  hasAudio: boolean
}

export type Level = "Iniciante" | "Intermediário" | "Avançado"

export type CourseModule = {
  id: string
  title: string
  description?: string
  lessonIds: string[]
}

export type Course = {
  id: string
  title: string
  tagline: string
  description: string
  level: Level
  category: string
  instructor: { name: string; role: string; bio: string }
  accent: string
  tags: string[]
  modules: CourseModule[]
}

export type UserRole = "student" | "instructor"

export type User = {
  name: string
  email: string
  role: UserRole
}
