import { lessonScript } from "@/lib/seed/script"

const s = lessonScript(
  {
    "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Minhas tarefas</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

</body>
</html>`,
    "styles.css": `* {
  box-sizing: border-box;
}
`,
  },
  "index.html",
)

s.say("Bem-vindo ao projeto! Vamos construir uma lista de tarefas, e nesta aula cuidamos da estrutura e do visual.")
s.say("Antes de pensar em cores, pense no significado. Tags semânticas dizem o que cada parte da página é.")

s.sayWhile("O <main> marca o conteúdo principal, e o <header> o cabeçalho do app.", () => {
  s.type(
    "index.html",
    "\n  <main class=\"app\">\n    <header>\n      <h1>Minhas tarefas</h1>\n      <p class=\"resumo\">Organize o seu dia, uma tarefa de cada vez.</p>\n    </header>\n\n  </main>",
    { at: { after: "<body>" } },
  )
})
s.run()
s.say("Leitores de tela e buscadores entendem essa estrutura. Uma página feita só de <div> não diz nada sobre si mesma.")
s.say("Para escrever uma tarefa nova, precisamos de um formulário: um <form> com um campo <input> e um <button>.")

s.challenge({
  title: "Crie o formulário",
  description:
    "Depois do </header>, dentro do <main>, crie um <form> com um <input> de texto e um <button> escrito \"Adicionar\".",
  hint: "<form> <input type=\"text\"> <button>Adicionar</button> </form>",
  checks: [
    { kind: "selector", file: "index.html", selector: "main form", message: "Existe um <form> dentro do <main>" },
    { kind: "selector", file: "index.html", selector: "form input", message: "O formulário tem um <input>" },
    { kind: "selector", file: "index.html", selector: "form button", text: "Adicionar", message: "O formulário tem um botão \"Adicionar\"" },
  ],
})

s.say("Minha versão tem alguns detalhes a mais. Vou explicar cada um.")
s.type(
  "index.html",
  "\n    <form id=\"formulario\">\n      <input id=\"campo\" type=\"text\" placeholder=\"O que você precisa fazer?\" required>\n      <button type=\"submit\">Adicionar</button>\n    </form>",
  { at: { after: "</header>\n" } },
)
s.say("Os ids vão ajudar o JavaScript a achar os elementos. O placeholder é a dica dentro do campo, e required impede enviar o campo vazio.")
s.sayWhile("As tarefas formam uma lista, então nada mais natural que um <ul>. Coloco dois exemplos para estilizar.", () => {
  s.type(
    "index.html",
    "\n\n    <ul id=\"lista\">\n      <li>Estudar Flexbox</li>\n      <li class=\"concluida\">Tomar um café</li>\n    </ul>",
    { at: { after: "</form>" } },
  )
})
s.run()
s.say("A estrutura está pronta. Funciona, mas ainda está sem graça. Vamos para o styles.css.")

s.sayWhile("Um fundo suave na página e uma fonte do sistema.", () => {
  s.type("styles.css", "\nbody {\n  font-family: system-ui, sans-serif;\n  background-color: #f1f5f9;\n  color: #0f172a;\n}\n")
})
s.sayWhile("O app vira um cartão branco, centralizado com margin auto e com largura máxima.", () => {
  s.type(
    "styles.css",
    "\n.app {\n  max-width: 480px;\n  margin: 40px auto;\n  padding: 24px;\n  background-color: white;\n  border-radius: 16px;\n  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);\n}\n",
  )
})
s.run()
s.sayWhile("O formulário em flex deixa o campo e o botão lado a lado. O flex: 1 faz o campo ocupar o espaço que sobra.", () => {
  s.type(
    "styles.css",
    "\n.resumo {\n  color: #64748b;\n}\n\nform {\n  display: flex;\n  gap: 8px;\n}\n\ninput {\n  flex: 1;\n  padding: 10px 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 16px;\n}\n",
  )
})
s.run()

s.challenge({
  title: "Estilize o botão",
  description:
    "Crie uma regra para o button com uma cor de fundo (background-color), uma cor de texto (color) e cursor: pointer, para mostrar a mãozinha ao passar o mouse.",
  hint: "button { background-color: ...; color: ...; cursor: pointer; }",
  checks: [
    {
      kind: "regex",
      file: "styles.css",
      pattern: "button\\s*\\{[^}]*background(-color)?\\s*:",
      message: "O botão tem uma cor de fundo",
    },
    {
      kind: "regex",
      file: "styles.css",
      pattern: "button\\s*\\{[^}]*[;{\\s]color\\s*:",
      message: "O botão tem uma cor de texto",
    },
    {
      kind: "regex",
      file: "styles.css",
      pattern: "button\\s*\\{[^}]*cursor\\s*:\\s*pointer",
      message: "O botão usa cursor: pointer",
    },
  ],
})

s.say("Veja o meu botão.")
s.type(
  "styles.css",
  "\nbutton {\n  padding: 10px 16px;\n  background-color: #2563eb;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 16px;\n  cursor: pointer;\n}\n",
)
s.run()
s.sayWhile("Para terminar, a lista: tiro as bolinhas e separo os itens com uma linha fina.", () => {
  s.type(
    "styles.css",
    "\nul {\n  list-style: none;\n  padding: 0;\n  margin: 20px 0 0;\n}\n\nli {\n  padding: 12px 4px;\n  border-bottom: 1px solid #e2e8f0;\n  cursor: pointer;\n}\n",
  )
})
s.sayWhile("E a classe concluida risca a tarefa. Na próxima aula, o JavaScript vai ligar e desligar essa classe.", () => {
  s.type("styles.css", "\n.concluida {\n  color: #94a3b8;\n  text-decoration: line-through;\n}\n")
})
s.run()
s.say("O app já tem cara de produto. Na próxima aula damos vida a ele com JavaScript.")

export const projetoTarefasEstrutura = s.build({
  id: "projeto-tarefas-estrutura",
  title: "Estrutura e visual do app",
  description: "HTML semântico para a lista de tarefas e um CSS caprichado com Flexbox.",
})
