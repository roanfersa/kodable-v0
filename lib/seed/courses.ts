import type { Course } from "@/lib/types"

export const courses: Course[] = [
  {
    id: "fundamentos-web",
    title: "Fundamentos da Web",
    tagline: "HTML e CSS do zero, escrevendo código desde a primeira aula.",
    description:
      "Entenda como uma página é construída: estrutura com HTML, estilo com CSS e layout com Flexbox. Cada aula tem desafios que você resolve no próprio código do instrutor.",
    level: "Iniciante",
    category: "Frontend",
    accent: "#4ade80",
    tags: ["HTML", "CSS", "Flexbox"],
    instructor: {
      name: "Rafael Mendes",
      role: "Desenvolvedor frontend",
      bio: "Dez anos construindo interfaces para a web. Acredita que se aprende a programar programando.",
    },
    modules: [
      {
        id: "html",
        title: "HTML essencial",
        description: "Estrutura, textos, listas e links.",
        lessonIds: ["html-primeira-pagina", "html-listas-links"],
      },
      {
        id: "css",
        title: "CSS na prática",
        description: "Cores, tipografia e layout com Flexbox.",
        lessonIds: ["css-cores-tipografia", "css-flexbox"],
      },
    ],
  },
  {
    id: "javascript-interativo",
    title: "JavaScript Interativo",
    tagline: "Dê vida às páginas manipulando o DOM e reagindo a eventos.",
    description:
      "Selecione elementos, escute cliques e atualize a página em tempo real. Você acompanha o raciocínio do instrutor e testa cada ideia no console integrado.",
    level: "Intermediário",
    category: "Frontend",
    accent: "#facc15",
    tags: ["JavaScript", "DOM", "Eventos"],
    instructor: {
      name: "Juliana Santos",
      role: "Engenheira de software",
      bio: "Trabalha com produtos web e ensina JavaScript para quem está começando na área.",
    },
    modules: [
      {
        id: "dom",
        title: "O DOM e os eventos",
        description: "Selecionar, alterar e reagir.",
        lessonIds: ["js-dom-eventos", "js-contador"],
      },
    ],
  },
  {
    id: "projeto-tarefas",
    title: "Projeto: Lista de Tarefas",
    tagline: "Junte HTML, CSS e JavaScript em um app completo.",
    description:
      "Construa do zero uma lista de tarefas: estrutura semântica, layout caprichado e a lógica para adicionar e concluir tarefas.",
    level: "Intermediário",
    category: "Projetos",
    accent: "#60a5fa",
    tags: ["Projeto", "JavaScript", "CSS"],
    instructor: {
      name: "Rafael Mendes",
      role: "Desenvolvedor frontend",
      bio: "Dez anos construindo interfaces para a web. Acredita que se aprende a programar programando.",
    },
    modules: [
      {
        id: "app",
        title: "Construindo o app",
        description: "Da estrutura à interatividade.",
        lessonIds: ["projeto-tarefas-estrutura", "projeto-tarefas-logica"],
      },
    ],
  },
]

export function getCourse(id: string) {
  return courses.find((course) => course.id === id)
}
