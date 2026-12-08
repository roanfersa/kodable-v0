# Kodable

**Aprenda programação editando o código da aula.**

Kodable é uma plataforma de ensino de programação baseada em *screencasts interativos*: a aula não é um vídeo, é o editor do instrutor gravado tecla por tecla. O aluno pode pausar a qualquer momento, editar o código, executar, ver o resultado ao vivo e resolver desafios verificados automaticamente — tudo sem sair da aula.

![Aula em andamento: editor, legenda e pré-visualização](docs/screenshots/aula.png)

## Funcionalidades

### Para quem aprende
- **Player de aulas interativas.** Arquivos, edições, seleção, criação e remoção de arquivos e execuções são reproduzidos no tempo certo, com legendas, velocidade de 0,75× a 2× e áudio do instrutor (quando gravado).
- **Pause e edite.** Com a aula pausada, o código vira seu: edite, execute (`Ctrl/⌘ + Enter`) e use o console. Ao dar play, a aula volta ao código do instrutor.
- **Desafios verificados.** A aula para sozinha em cada desafio. O botão *Verificar* confere sua solução com seletores CSS (`h2` com texto "Sobre mim", `.cards` com `display: flex`…) ou expressões regulares sobre HTML, CSS e JS.
- **Pré-visualização isolada.** A página roda em um `iframe` *sandbox*, com CSS e JS do projeto embutidos, console com `console.log`, erros e avaliação de expressões, além de navegação entre páginas do próprio projeto.
- **Progresso.** Aulas concluídas, desafios resolvidos, posição salva por aula, "continuar de onde parou" e painel com atividade recente.
- **Links para um trecho.** `/aula/<id>?t=90` abre a aula direto no segundo 90.

### Para quem ensina
- **Estúdio de gravação no navegador.** Prepare os arquivos iniciais (a partir de um template), grave com ou sem microfone (medidor de nível incluso), pause e continue, e marque desafios durante a gravação.
- **Editor de aulas.** Uma timeline com histograma de atividade permite:
  - **cortar trechos** arrastando (cortes não destrutivos, com desfazer);
  - **escrever legendas**;
  - **configurar desafios**, com dica e verificações. O botão *Testar verificações* confirma que elas falham no início do desafio e passam na sua solução.
- **Publicação.** Escolha curso e módulo e a aula aparece no catálogo com o selo *Nova*.

| Catálogo | Página do curso |
| --- | --- |
| ![Catálogo de cursos](docs/screenshots/cursos.png) | ![Página do curso](docs/screenshots/curso.png) |

![Página inicial](docs/screenshots/landing.png)

## Como funciona

Uma aula (`Recording`) é um conjunto de dados, não um vídeo:

```ts
{
  initialFiles: { "index.html": "...", "styles.css": "..." },
  events: [
    { type: "edit", t: 1200, file: "index.html", from: 42, to: 42, insert: "<h2>" },
    { type: "run", t: 5300 },
    // select, create, delete...
  ],
  captions: [{ t, duration, text }],
  challenges: [{ t, title, checks: [{ kind: "selector", file, selector, text, message }] }],
  cuts: [{ start, end }],
  hasAudio: true,
}
```

- **`lib/recording/engine.ts`** — reproduz os eventos de forma incremental: avançar aplica só os eventos novos, e voltar reconstrói o estado. Também contém o `diffText`, que gera a edição mínima entre duas versões, e o mapeamento entre tempo real e tempo virtual, que já desconta os cortes.
- **`hooks/use-playback-clock.ts`** — relógio do player. Usa `requestAnimationFrame` ou o `currentTime` do áudio, pula os cortes e para exatamente no tempo de cada desafio.
- **`lib/preview/build-document.ts`** — monta o documento da pré-visualização: resolve caminhos, embute `<link>` e `<script src>` e injeta a ponte de console e navegação via `postMessage`, protegida por um token.
- **`lib/challenges.ts`** — avalia as verificações com `DOMParser` + `querySelectorAll` ou regex.
- **`lib/seed/script.ts`** — DSL usada para escrever as 8 aulas de exemplo como roteiro (`say`, `type`, `run`, `challenge`…), com digitação de ritmo humano e determinística.

### Stack
- Next.js 16 (App Router, Turbopack), React 19 e TypeScript
- Tailwind CSS e componentes shadcn/ui (Radix)
- CodeMirror 6 e `react-resizable-panels`
- IndexedDB (`idb-keyval`) para gravações e áudio; `localStorage` para sessão e progresso
- MediaRecorder e Web Audio para gravação de voz e medidor de nível

## Rodando localmente

Requer **Node 20.9+** e **pnpm**.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Outros scripts:

```bash
pnpm test         # testes do motor de reprodução + validação das aulas de exemplo
pnpm lint
pnpm typecheck
pnpm build
```

### Contas de demonstração
Não há backend: a autenticação é uma demonstração e tudo fica salvo no navegador. Na tela de login há atalhos para:

| Perfil | E-mail |
| --- | --- |
| Aluno | `aluno@kodable.dev` |
| Instrutor | `instrutor@kodable.dev` |

As aulas de exemplo podem ser assistidas sem cadastro.

## Estrutura

```
app/                 rotas (catálogo, curso, aula, painel, login, gravador, área do instrutor)
components/
  workspace/         editor, árvore de arquivos, pré-visualização e console
  player/            player da aula, controles e painel de desafio
  studio/            timeline, editor de desafios e lista de gravações
lib/
  recording/         motor de reprodução e cortes
  preview/           montagem do documento da pré-visualização
  seed/              cursos e aulas de exemplo (roteiros)
  storage/           IndexedDB e progresso
scripts/             testes e validador das aulas
```

## Limitações conhecidas
- Sem servidor: as aulas gravadas e o progresso ficam no navegador de quem usou (IndexedDB e `localStorage`).
- A interface de gravação e o player foram pensados para desktop. No celular, os painéis ficam apertados.
