import { lessonScript } from "@/lib/seed/script"

const s = lessonScript(
  {
    "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Nossos planos</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Nossos planos</h1>
  <div class="cards">
    <div class="card">
      <h2>Básico</h2>
      <p>Para quem está começando.</p>
      <strong>R$ 19</strong>
    </div>
    <div class="card">
      <h2>Pro</h2>
      <p>Mais aulas e desafios.</p>
      <strong>R$ 39</strong>
    </div>
    <div class="card">
      <h2>Equipe</h2>
      <p>Para estudar em grupo.</p>
      <strong>R$ 99</strong>
    </div>
  </div>
</body>
</html>`,
    "styles.css": `body {
  font-family: system-ui, sans-serif;
  background-color: #f1f5f9;
  margin: 40px;
}

.card {
  background-color: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
}
`,
  },
  "styles.css",
)

s.run()
s.say("Temos três cards de planos, mas eles estão empilhados. Uma <div> ocupa a linha inteira por padrão.")
s.say("O Flexbox resolve isso. Ele é ligado no elemento pai, e os filhos diretos passam a ser organizados por ele.")

s.sayWhile("O pai dos cards é a div com a classe \"cards\". Basta um display: flex.", () => {
  s.type("styles.css", "\n.cards {\n  display: flex;\n}\n")
})
s.run()
s.say("Uma linha de CSS e os cards ficaram lado a lado! Por padrão, o flex organiza os filhos em linha.")
s.sayWhile("Eles estão grudados. A propriedade gap cria um espaço entre os itens.", () => {
  s.type("styles.css", "  gap: 16px;\n", { at: { after: "display: flex;\n" } })
})
s.run()
s.say("O gap é melhor do que colocar margin em cada card: o espaço fica só entre eles, nunca nas bordas.")
s.say("Repare que cada card tem uma largura diferente, conforme o texto. A propriedade flex: 1 faz cada filho crescer na mesma proporção.")

s.challenge({
  title: "Cards do mesmo tamanho",
  description:
    "Na regra .card, adicione flex: 1 para que os três cards dividam o espaço disponível igualmente.",
  hint: "A propriedade vai no filho (.card), não no pai (.cards).",
  checks: [
    {
      kind: "regex",
      file: "styles.css",
      pattern: "\\.card\\s*\\{[^}]*flex(-grow)?\\s*:\\s*1",
      message: "A regra .card tem flex: 1",
    },
  ],
})

s.say("A solução é uma linha só.")
s.type("styles.css", "  flex: 1;\n", { at: { after: "padding: 20px;\n" } })
s.run()
s.say("Agora os três cards têm exatamente a mesma largura, não importa o tamanho do texto.")

s.say("Vamos usar flex em mais um lugar: um cabeçalho com o logo de um lado e um link do outro.")
s.sayWhile("Primeiro o HTML.", () => {
  s.type("index.html", "\n  <header class=\"topo\">\n    <strong>Kodable</strong>\n    <a href=\"#\">Entrar</a>\n  </header>\n", {
    at: { after: "<body>" },
  })
})
s.sayWhile("No CSS, justify-content distribui os itens no eixo principal. space-between joga um em cada ponta.", () => {
  s.type("styles.css", "\n.topo {\n  display: flex;\n  justify-content: space-between;\n")
})
s.sayWhile("E align-items alinha no outro eixo, o vertical. center deixa tudo na mesma altura.", () => {
  s.type("styles.css", "  align-items: center;\n  margin-bottom: 24px;\n}\n")
})
s.run()
s.say("Resumindo: justify-content trabalha no eixo principal e align-items no eixo cruzado.")
s.say("Com flex-direction: column, o eixo principal vira vertical. Aí align-items passa a alinhar na horizontal.")

s.challenge({
  title: "Centralize o conteúdo dos cards",
  description:
    "Transforme cada .card em um flex container em coluna (display: flex e flex-direction: column) e centralize o conteúdo na horizontal com align-items: center.",
  hint: "Tudo vai dentro da regra .card: display, flex-direction e align-items.",
  checks: [
    { kind: "regex", file: "styles.css", pattern: "\\.card\\s*\\{[^}]*display\\s*:\\s*flex", message: "O .card usa display: flex" },
    {
      kind: "regex",
      file: "styles.css",
      pattern: "\\.card\\s*\\{[^}]*flex-direction\\s*:\\s*column",
      message: "O .card usa flex-direction: column",
    },
    {
      kind: "regex",
      file: "styles.css",
      pattern: "\\.card\\s*\\{[^}]*align-items\\s*:\\s*center",
      message: "O .card usa align-items: center",
    },
  ],
})

s.say("Veja a minha versão.")
s.type("styles.css", "  display: flex;\n  flex-direction: column;\n  align-items: center;\n", { at: { after: "flex: 1;\n" } })
s.run()
s.say("Um card pode ser filho de um flex container e, ao mesmo tempo, ser um flex container. Isso é muito comum.")
s.say("Com display: flex, gap, justify-content e align-items você já monta a maioria dos layouts do dia a dia.")

export const cssFlexbox = s.build({
  id: "css-flexbox",
  title: "Layout com Flexbox",
  description: "display: flex, gap, justify-content e align-items para montar uma linha de cards e um cabeçalho.",
})
