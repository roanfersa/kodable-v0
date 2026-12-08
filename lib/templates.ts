import type { FileMap } from "@/lib/types"

export type Template = { id: string; label: string; description: string; files: FileMap; activeFile: string }

export const templates: Template[] = [
  {
    id: "web",
    label: "HTML + CSS + JS",
    description: "Página com estilo e script já conectados.",
    activeFile: "index.html",
    files: {
      "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Aula</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Olá!</h1>

  <script src="script.js"></script>
</body>
</html>
`,
      "styles.css": `body {
  font-family: system-ui, sans-serif;
  margin: 40px;
}
`,
      "script.js": `console.log("Pronto para começar!")
`,
    },
  },
  {
    id: "html",
    label: "Só HTML",
    description: "Um documento HTML vazio.",
    activeFile: "index.html",
    files: {
      "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Aula</title>
</head>
<body>

</body>
</html>
`,
    },
  },
  {
    id: "js",
    label: "JavaScript puro",
    description: "Só um script; use o console para ver os resultados.",
    activeFile: "script.js",
    files: {
      "script.js": `// Os resultados de console.log aparecem no console abaixo
`,
    },
  },
]
