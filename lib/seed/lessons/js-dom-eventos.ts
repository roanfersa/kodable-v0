import { lessonScript } from "@/lib/seed/script"

const s = lessonScript(
  {
    "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>DOM e eventos</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1 id="titulo">Olá!</h1>
  <p class="mensagem">Clique no botão para ver a mágica.</p>
  <button id="botao">Clique aqui</button>

  <script src="script.js"></script>
</body>
</html>`,
    "styles.css": `body {
  font-family: system-ui, sans-serif;
  margin: 40px;
}

button {
  padding: 10px 18px;
  font-size: 16px;
  border-radius: 8px;
  border: none;
  background-color: #facc15;
  cursor: pointer;
}
`,
    "script.js": `// Nosso JavaScript começa aqui
`,
  },
  "script.js",
)

s.say("Oi! Nesta aula o JavaScript vai conversar com a página.")
s.say("Quando o navegador lê o HTML, ele monta uma árvore de objetos chamada DOM. Mexendo no DOM, mudamos a página.")

s.sayWhile("Primeiro, o console.log. Ele escreve uma mensagem no console, ótimo para conferir o que está acontecendo.", () => {
  s.type("script.js", "console.log(\"Olá do JavaScript!\")\n")
})
s.run()
s.say("A mensagem apareceu no console, logo abaixo do preview. Use-o sempre que estiver em dúvida.")

s.sayWhile("Para pegar um elemento, usamos document.querySelector com um seletor CSS, igualzinho ao do styles.css.", () => {
  s.type("script.js", "\nconst titulo = document.querySelector(\"#titulo\")\n")
})
s.sayWhile("A propriedade textContent guarda o texto do elemento.", () => {
  s.type("script.js", "console.log(titulo.textContent)\n")
})
s.run()
s.say("O console mostrou \"Olá!\", o texto do nosso <h1>.")
s.sayWhile("E se atribuirmos um valor ao textContent, o texto muda na página.", () => {
  s.type("script.js", "titulo.textContent = \"Olá, DOM!\"\n")
})
s.run()
s.say("O título mudou sem tocarmos no HTML. Quem mudou foi o JavaScript.")

s.challenge({
  title: "Troque a mensagem",
  description:
    "Selecione o parágrafo que tem a classe \"mensagem\" com document.querySelector e troque o texto dele usando textContent.",
  hint: "Classes usam ponto no seletor: document.querySelector(\".mensagem\").",
  checks: [
    {
      kind: "regex",
      file: "script.js",
      pattern: "querySelector\\(\\s*[\"'`]\\.mensagem[\"'`]\\s*\\)",
      message: "O parágrafo .mensagem foi selecionado com querySelector",
    },
    {
      kind: "regex",
      file: "script.js",
      pattern: "querySelector\\(\\s*[\"'`]\\.mensagem[\"'`]\\s*\\)[\\s\\S]*\\.textContent\\s*=[^=]",
      message: "O textContent da mensagem recebe um novo texto",
    },
  ],
})

s.say("Fiz assim: guardo o elemento em uma constante e depois mudo o texto.")
s.type("script.js", "\nconst mensagem = document.querySelector(\".mensagem\")\nmensagem.textContent = \"O JavaScript mudou este texto.\"\n")
s.run()

s.say("Até agora o código roda uma vez, quando a página carrega. Para reagir ao usuário, usamos eventos.")
s.sayWhile("Primeiro selecionamos o botão.", () => {
  s.type("script.js", "\nconst botao = document.querySelector(\"#botao\")\n")
})
s.sayWhile("addEventListener recebe o nome do evento e uma função. O navegador chama essa função a cada clique.", () => {
  s.type("script.js", "\nbotao.addEventListener(\"click\", () => {\n  console.log(\"Clicou!\")\n})\n")
})
s.run()
s.say("Clique no botão do preview e observe o console: uma mensagem nova a cada clique.")
s.sayWhile("Dentro da função podemos mexer no DOM também.", () => {
  s.type("script.js", "  titulo.textContent = \"Você clicou!\"\n", { at: { after: "console.log(\"Clicou!\")\n" } })
})
s.run()
s.say("Agora o clique muda o título. Esse é o ciclo básico: evento, função, mudança na página.")

s.challenge({
  title: "Título colorido",
  description:
    "Faça o título mudar de cor quando ele próprio for clicado: adicione um evento de \"click\" no titulo e, dentro da função, altere titulo.style.color.",
  hint: "titulo.addEventListener(\"click\", () => { titulo.style.color = \"...\" })",
  checks: [
    {
      kind: "regex",
      file: "script.js",
      pattern: "(titulo|[\"'`]#titulo[\"'`]\\s*\\))\\.addEventListener\\(\\s*[\"'`]click[\"'`]",
      message: "O título tem um evento de clique",
    },
    {
      kind: "regex",
      file: "script.js",
      pattern: "\\.style\\.color\\s*=[^=]",
      message: "A cor do título muda com style.color",
    },
  ],
})

s.say("Minha solução:")
s.type("script.js", "\ntitulo.addEventListener(\"click\", () => {\n  titulo.style.color = \"#9333ea\"\n})\n")
s.run()
s.say("Clique no título e veja a cor mudar. Na próxima aula usamos tudo isso para construir um contador.")

export const jsDomEventos = s.build({
  id: "js-dom-eventos",
  title: "O DOM e os eventos",
  description: "querySelector, textContent, console.log e addEventListener para reagir a cliques.",
  author: "Juliana Santos",
})
