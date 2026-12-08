import { lessonScript } from "@/lib/seed/script"

const s = lessonScript(
  {
    "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Café com código</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Café com código</h1>
  <p class="subtitulo">Um blog sobre programação e boas xícaras de café.</p>
  <p>Hoje vamos falar sobre cores e tipografia no CSS. Pequenos ajustes deixam qualquer página muito mais agradável de ler.</p>
  <p class="destaque">Dica: use no máximo duas fontes diferentes por página.</p>
</body>
</html>`,
    "styles.css": `/* Estilos do blog */
`,
  },
  "styles.css",
)

s.run()
s.say("Esta página ainda está com o visual padrão do navegador. Vamos deixá-la com cara de blog só com CSS.")
s.say("Uma regra CSS tem duas partes: o seletor, que diz quem vai ser estilizado, e as declarações entre chaves.")

s.sayWhile("Começo pelo body. Tudo que eu definir aqui é herdado pelos elementos de dentro.", () => {
  s.type("styles.css", "\nbody {\n  font-family: system-ui, sans-serif;\n")
})
s.say("Em font-family listamos fontes em ordem de preferência. Se a primeira não existir no computador, o navegador tenta a próxima.")
s.sayWhile("Agora as cores. #1f2937 é uma cor em hexadecimal: dois dígitos para vermelho, verde e azul.", () => {
  s.type("styles.css", "  color: #1f2937;\n  background-color: #fdf8f3;\n  margin: 40px;\n}\n")
})
s.run()
s.say("Texto cinza-escuro em um fundo creme cansa menos a vista do que preto puro no branco.")

s.sayWhile("Para o título, uso outra forma de escrever cores: rgb(), com valores de 0 a 255.", () => {
  s.type("styles.css", "\nh1 {\n  color: rgb(146, 64, 14);\n  font-family: Georgia, serif;\n  font-size: 40px;\n}\n")
})
s.run()
s.say("Hexadecimal e rgb() descrevem as mesmas cores. Use a forma que achar mais fácil de ler.")
s.say("O h1 é um seletor de tag: ele afeta todos os <h1> da página. Faça o mesmo com os parágrafos.")

s.challenge({
  title: "Texto confortável de ler",
  description:
    "Crie uma regra para a tag p com font-size de 18px e um line-height (altura da linha) de 1.6. Valores sem unidade no line-height são relativos ao tamanho da fonte.",
  hint: "p { font-size: 18px; line-height: 1.6; }",
  checks: [
    {
      kind: "regex",
      file: "styles.css",
      pattern: "(^|[\\s},])p\\s*\\{[^}]*font-size\\s*:\\s*18px",
      message: "A regra p tem font-size: 18px",
    },
    {
      kind: "regex",
      file: "styles.css",
      pattern: "(^|[\\s},])p\\s*\\{[^}]*line-height\\s*:\\s*1(\\.\\d+)?\\s*;?",
      message: "A regra p tem line-height (ex.: 1.6)",
    },
  ],
})

s.say("Minha solução:")
s.type("styles.css", "\np {\n  font-size: 18px;\n  line-height: 1.6;\n}\n")
s.run()
s.say("Com mais espaço entre as linhas, o texto respira.")

s.say("E se eu quiser estilizar só um parágrafo? Para isso servem as classes.")
s.say("No HTML, o primeiro parágrafo tem class=\"subtitulo\". No CSS, selecionamos uma classe com um ponto na frente.")
s.sayWhile("Vou deixar o subtítulo cinza e em itálico.", () => {
  s.type("styles.css", "\n.subtitulo {\n  color: #6b7280;\n  font-style: italic;\n}\n")
})
s.run()
s.say("Ele continua com os 18px da regra p, mas a cor da classe vence: um seletor de classe é mais específico que um de tag.")

s.challenge({
  title: "Destaque a dica",
  description:
    "O último parágrafo tem a classe \"destaque\". Crie uma regra .destaque que dê a ele uma cor de fundo (background-color) e deixe o texto em negrito (font-weight: bold).",
  hint: "Comece o seletor com ponto: .destaque { background-color: ...; font-weight: bold; }",
  checks: [
    {
      kind: "regex",
      file: "styles.css",
      pattern: "\\.destaque\\s*\\{[^}]*background(-color)?\\s*:",
      message: "A classe .destaque tem uma cor de fundo",
    },
    {
      kind: "regex",
      file: "styles.css",
      pattern: "\\.destaque\\s*\\{[^}]*font-weight\\s*:\\s*(bold|bolder|[6-9]00)",
      message: "A classe .destaque usa texto em negrito",
    },
  ],
})

s.say("Eu fiz assim, com um pouco de espaçamento e cantos arredondados de bônus.")
s.type(
  "styles.css",
  "\n.destaque {\n  background-color: #fef3c7;\n  font-weight: bold;\n  padding: 12px 16px;\n  border-radius: 8px;\n}\n",
)
s.run()
s.say("Pronto: cores, fontes e classes. Na próxima aula vamos organizar elementos lado a lado com Flexbox.")

export const cssCoresTipografia = s.build({
  id: "css-cores-tipografia",
  title: "Cores e tipografia",
  description: "Cores em hexadecimal e rgb(), fontes, tamanhos, altura da linha e a diferença entre seletores de tag e de classe.",
})
