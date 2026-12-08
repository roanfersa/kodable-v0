import { lessonScript } from "@/lib/seed/script"

const s = lessonScript(
  {
    "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Bolo de cenoura</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Bolo de cenoura</h1>

</body>
</html>`,
    "styles.css": `body {
  font-family: system-ui, sans-serif;
  margin: 40px;
  line-height: 1.5;
}
`,
  },
  "index.html",
)

s.say("Nesta aula vamos montar a página de uma receita usando listas e links.")
s.say("Uma receita é praticamente feita de listas: a de ingredientes e a do passo a passo.")

s.sayWhile("Para os ingredientes, a ordem não importa. Por isso usamos <ul>, uma lista não ordenada.", () => {
  s.type("index.html", "\n  <h2>Ingredientes</h2>\n  <ul>\n", { at: { after: "</h1>" } })
})
s.sayWhile("Cada item da lista fica dentro de uma tag <li>.", () => {
  s.type("index.html", "    <li>3 cenouras médias</li>\n    <li>3 ovos</li>\n    <li>2 xícaras de farinha de trigo</li>\n  </ul>", {
    at: { after: "  <ul>\n" },
  })
})
s.run()
s.say("O navegador desenha uma bolinha antes de cada item. Esse é o estilo padrão do <ul>.")
s.say("Já no modo de preparo a ordem importa muito. Para isso existe o <ol>, a lista ordenada, que numera os itens sozinha.")

s.challenge({
  title: "Escreva o modo de preparo",
  description:
    "Depois da lista de ingredientes, crie um subtítulo <h2> com o texto \"Modo de preparo\" e, logo abaixo, uma lista ordenada <ol> com pelo menos três passos <li>.",
  hint: "A estrutura é igual à do <ul>, só troque a tag: <ol> <li>...</li> </ol>.",
  checks: [
    { kind: "selector", file: "index.html", selector: "h2", text: "Modo de preparo", message: "Existe um <h2> com o texto \"Modo de preparo\"" },
    { kind: "selector", file: "index.html", selector: "ol", message: "Há uma lista ordenada <ol>" },
    { kind: "selector", file: "index.html", selector: "ol > li:nth-of-type(3)", message: "A lista <ol> tem pelo menos três itens" },
  ],
})

s.say("Veja como eu fiz.")
s.type(
  "index.html",
  "\n\n  <h2>Modo de preparo</h2>\n  <ol>\n    <li>Bata as cenouras e os ovos no liquidificador.</li>\n    <li>Misture a farinha aos poucos.</li>\n    <li>Asse por 40 minutos a 180 °C.</li>\n  </ol>",
  { at: { after: "</ul>" } },
)
s.run()
s.say("Repare que os números aparecem sozinhos. Se você trocar a ordem dos itens, a numeração se ajusta.")

s.say("Agora, links. A tag <a> transforma um texto em link, e o atributo href diz para onde ele leva.")
s.sayWhile("Vou colocar um link para quem quiser saber mais sobre cenouras.", () => {
  s.type(
    "index.html",
    "\n\n  <p>\n    <a href=\"https://pt.wikipedia.org/wiki/Cenoura\" target=\"_blank\">Saiba mais sobre a cenoura</a>\n  </p>",
    { at: { after: "</ol>" } },
  )
})
s.run()
s.say("O target=\"_blank\" pede ao navegador para abrir o link em uma nova aba, assim a pessoa não perde a receita.")

s.say("Links também podem levar para um trecho da própria página. Para isso, damos um id ao destino.")
s.sayWhile("Coloco o id \"ingredientes\" no primeiro subtítulo.", () => {
  s.type("index.html", " id=\"ingredientes\"", { at: { after: "<h2" } })
})
s.sayWhile("E, no topo, um <nav>: a tag que agrupa os links de navegação. O href começa com # seguido do id.", () => {
  s.type("index.html", "\n  <nav>\n    <a href=\"#ingredientes\">Ingredientes</a>\n  </nav>", { at: { after: "<body>" } })
})
s.run()

s.challenge({
  title: "Complete o menu",
  description:
    "Dê o id \"preparo\" ao subtítulo \"Modo de preparo\" e adicione, dentro do <nav>, um segundo link que leve até ele.",
  hint: "No <h2> use id=\"preparo\" e no <nav> crie <a href=\"#preparo\">Modo de preparo</a>.",
  checks: [
    { kind: "selector", file: "index.html", selector: "h2#preparo", message: "O <h2> do modo de preparo tem id=\"preparo\"" },
    { kind: "selector", file: "index.html", selector: "nav a[href=\"#preparo\"]", message: "O <nav> tem um link com href=\"#preparo\"" },
  ],
})

s.say("Minha solução: primeiro o id no subtítulo...")
s.type("index.html", " id=\"preparo\"", { at: { after: "<h2", nth: 2 } })
s.sayWhile("...e depois o link no menu.", () => {
  s.type("index.html", "\n    <a href=\"#preparo\">Modo de preparo</a>", { at: { after: "Ingredientes</a>" } })
})
s.run()
s.say("Pronto! Agora você sabe organizar conteúdo em listas e ligar páginas e trechos com links. Na próxima aula entramos no CSS.")

export const htmlListasLinks = s.build({
  id: "html-listas-links",
  title: "Listas e links",
  description: "Listas ordenadas e não ordenadas, links externos, target e um menu de navegação.",
})
