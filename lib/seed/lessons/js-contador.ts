import { lessonScript } from "@/lib/seed/script"

const s = lessonScript(
  {
    "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Contador</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="contador">
    <h1>Contador</h1>
    <p id="valor">?</p>
    <div class="botoes">
      <button id="diminuir">−</button>
      <button id="zerar">Zerar</button>
      <button id="aumentar">+</button>
    </div>
  </main>

  <script src="script.js"></script>
</body>
</html>`,
    "styles.css": `body {
  font-family: system-ui, sans-serif;
  display: flex;
  justify-content: center;
  margin: 40px;
}

.contador {
  text-align: center;
}

#valor {
  font-size: 64px;
  font-weight: bold;
  margin: 16px 0;
}

.botoes {
  display: flex;
  gap: 8px;
}

button {
  padding: 10px 18px;
  font-size: 18px;
  border: none;
  border-radius: 8px;
  background-color: #facc15;
  cursor: pointer;
}
`,
    "script.js": `// Lógica do contador
`,
  },
  "script.js",
)

s.run()
s.say("Nesta aula vamos construir um contador com três botões: diminuir, zerar e aumentar.")
s.say("A ideia central é separar duas coisas: o estado, que é o número guardado em uma variável, e a tela, que mostra esse número.")

s.sayWhile("O estado fica em uma variável. Uso let, e não const, porque o valor vai mudar.", () => {
  s.type("script.js", "let count = 0\n")
})
s.sayWhile("Também guardo o parágrafo onde o número aparece.", () => {
  s.type("script.js", "\nconst valor = document.querySelector(\"#valor\")\n")
})
s.sayWhile("A função render pega o estado e desenha na tela. É o único lugar que mexe no parágrafo.", () => {
  s.type("script.js", "\nfunction render() {\n  valor.textContent = count\n}\n\nrender()\n")
})
s.run()
s.say("O ponto de interrogação virou 0: o render mostrou o estado inicial.")

s.sayWhile("Agora o botão de aumentar: no clique, somamos 1 ao count e chamamos o render de novo.", () => {
  s.type(
    "script.js",
    "\ndocument.querySelector(\"#aumentar\").addEventListener(\"click\", () => {\n  count = count + 1\n  render()\n})\n",
  )
})
s.run()
s.say("Clique no + algumas vezes. Cada clique muda o estado e o render atualiza a tela.")
s.say("Se esquecermos o render(), o count muda, mas a tela continua mostrando o número antigo.")

s.challenge({
  title: "Botão de diminuir",
  description:
    "Faça o botão #diminuir funcionar: no clique, subtraia 1 do count e chame render() para atualizar a tela.",
  hint: "É quase igual ao botão de aumentar. Troque o seletor e o sinal da conta.",
  checks: [
    {
      kind: "regex",
      file: "script.js",
      pattern: "[\"'`]#diminuir[\"'`]\\s*\\)[\\s\\S]*addEventListener\\(\\s*[\"'`]click[\"'`]",
      message: "O botão #diminuir tem um evento de clique",
    },
    {
      kind: "regex",
      file: "script.js",
      pattern: "count\\s*-=\\s*1|count\\s*--|--\\s*count|count\\s*=\\s*count\\s*-\\s*1",
      message: "O count diminui em 1",
    },
    {
      kind: "regex",
      file: "script.js",
      pattern: "#diminuir[\\s\\S]*render\\(\\s*\\)",
      message: "O render() é chamado depois de diminuir",
    },
  ],
})

s.say("Veja como eu fiz.")
s.type(
  "script.js",
  "\ndocument.querySelector(\"#diminuir\").addEventListener(\"click\", () => {\n  count = count - 1\n  render()\n})\n",
)
s.run()
s.say("Como toda mudança passa pelo render, é fácil adicionar comportamentos novos.")
s.sayWhile("Por exemplo: deixar o número vermelho quando ele for negativo. classList.toggle liga a classe quando a condição é verdadeira.", () => {
  s.type("script.js", "\n  valor.classList.toggle(\"negativo\", count < 0)", { at: { after: "valor.textContent = count" } })
})
s.sayWhile("No CSS, a classe negativo muda a cor.", () => {
  s.type("styles.css", "\n.negativo {\n  color: #dc2626;\n}\n")
})
s.run()
s.say("Diminua até passar do zero e veja o número ficar vermelho. Nenhum botão precisou saber disso.")

s.challenge({
  title: "Botão de zerar",
  description: "Faça o botão #zerar voltar o count para 0 e atualizar a tela.",
  hint: "No clique de #zerar, atribua count = 0 e chame render().",
  checks: [
    {
      kind: "regex",
      file: "script.js",
      pattern: "[\"'`]#zerar[\"'`]\\s*\\)[\\s\\S]*addEventListener\\(\\s*[\"'`]click[\"'`]",
      message: "O botão #zerar tem um evento de clique",
    },
    {
      kind: "regex",
      file: "script.js",
      pattern: "#zerar[\\s\\S]*count\\s*=\\s*0\\b",
      message: "O count volta para 0",
    },
    {
      kind: "regex",
      file: "script.js",
      pattern: "#zerar[\\s\\S]*render\\(\\s*\\)",
      message: "O render() é chamado depois de zerar",
    },
  ],
})

s.say("Minha solução:")
s.type("script.js", "\ndocument.querySelector(\"#zerar\").addEventListener(\"click\", () => {\n  count = 0\n  render()\n})\n")
s.run()
s.say("Pronto! Estado em uma variável, uma função que desenha a tela e eventos que mudam o estado. Esse padrão aparece em todo app.")

export const jsContador = s.build({
  id: "js-contador",
  title: "Construindo um contador",
  description: "Estado em uma variável, uma função render() e botões para aumentar, diminuir e zerar.",
  author: "Juliana Santos",
})
