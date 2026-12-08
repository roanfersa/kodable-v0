import { lessonScript } from "@/lib/seed/script"

const s = lessonScript(
  {
    "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Minha primeira página</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

</body>
</html>`,
    "styles.css": `body {
  font-family: system-ui, sans-serif;
  margin: 40px;
}
`,
  },
  "index.html",
)

s.say("Olá! Nesta aula vamos escrever nossa primeira página HTML. Você pode pausar a qualquer momento e editar o código.")
s.say("Tudo que aparece na página fica dentro da tag <body>. Vamos começar com um título.")

s.sayWhile("A tag <h1> é o título principal da página.", () => {
  s.type("index.html", "\n  <h1>Olá, mundo!</h1>", { at: { after: "<body>" } })
})
s.run()
s.say("Cliquei em Executar e o navegador ao lado mostrou o resultado.")

s.sayWhile("Agora um parágrafo, com a tag <p>.", () => {
  s.type("index.html", "\n  <p>Estou aprendendo HTML na Kodable.</p>", { at: { after: "</h1>" } })
})
s.run()

s.say("Sua vez! A aula vai pausar e você resolve o desafio direto no editor.")
s.challenge({
  title: "Adicione um subtítulo",
  description:
    "Logo abaixo do parágrafo, crie um subtítulo <h2> com o texto \"Sobre mim\" e, depois dele, outro parágrafo contando algo sobre você.",
  hint: "Use <h2>Sobre mim</h2> e em seguida <p>...</p>.",
  checks: [
    { kind: "selector", file: "index.html", selector: "h2", text: "Sobre mim", message: "Existe um <h2> com o texto \"Sobre mim\"" },
    { kind: "selector", file: "index.html", selector: "h2 ~ p", message: "Há um parágrafo depois do <h2>" },
  ],
})

s.say("Veja como eu resolvi.")
s.type("index.html", "\n  <h2>Sobre mim</h2>\n  <p>Gosto de café e de resolver problemas.</p>", {
  at: { after: "na Kodable.</p>" },
})
s.run()

s.say("Agora vamos dar um pouco de estilo. Abro o arquivo styles.css.")
s.sayWhile("Mudo a cor do título com a propriedade color.", () => {
  s.type("styles.css", "\nh1 {\n  color: #16a34a;\n}\n")
})
s.run()

s.challenge({
  title: "Estilize o subtítulo",
  description: "No styles.css, deixe o <h2> com a cor #2563eb e em letras maiúsculas (text-transform: uppercase).",
  hint: "Crie uma regra h2 { ... } com color e text-transform.",
  checks: [
    { kind: "regex", file: "styles.css", pattern: "h2\\s*\\{[^}]*color\\s*:\\s*#2563eb", message: "O h2 tem color: #2563eb" },
    {
      kind: "regex",
      file: "styles.css",
      pattern: "h2\\s*\\{[^}]*text-transform\\s*:\\s*uppercase",
      message: "O h2 usa text-transform: uppercase",
    },
  ],
})

s.type("styles.css", "\nh2 {\n  color: #2563eb;\n  text-transform: uppercase;\n}\n")
s.run()
s.say("Pronto: uma página com título, parágrafos e estilo. Na próxima aula vamos usar listas e links.")

export const htmlPrimeiraPagina = s.build({
  id: "html-primeira-pagina",
  title: "Sua primeira página HTML",
  description: "Estrutura de um documento, títulos, parágrafos e o primeiro CSS.",
})
