import type { Recording } from "@/lib/types"

import { cssCoresTipografia } from "./css-cores-tipografia"
import { cssFlexbox } from "./css-flexbox"
import { htmlListasLinks } from "./html-listas-links"
import { htmlPrimeiraPagina } from "./html-primeira-pagina"
import { jsContador } from "./js-contador"
import { jsDomEventos } from "./js-dom-eventos"
import { projetoTarefasEstrutura } from "./projeto-tarefas-estrutura"
import { projetoTarefasLogica } from "./projeto-tarefas-logica"

/** Aulas roteirizadas que acompanham a plataforma, indexadas pelo id usado em `courses.ts`. */
export const seedLessons: Record<string, Recording> = Object.fromEntries(
  [
    htmlPrimeiraPagina,
    htmlListasLinks,
    cssCoresTipografia,
    cssFlexbox,
    jsDomEventos,
    jsContador,
    projetoTarefasEstrutura,
    projetoTarefasLogica,
  ].map((lesson) => [lesson.id, lesson]),
)
