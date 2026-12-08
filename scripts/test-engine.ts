/**
 * Testes do motor de gravação (sem dependências: node:test + assert).
 * Uso: pnpm test
 */
import assert from "node:assert/strict"
import { test } from "node:test"

import {
  applyEvent,
  captionAt,
  createReplayer,
  diffText,
  initialState,
  normalizeCuts,
  realToVirtual,
  skipCuts,
  virtualDuration,
  virtualToReal,
} from "../lib/recording/engine"
import { buildPreviewDocument, resolvePath } from "../lib/preview/build-document"
import type { Recording } from "../lib/types"

test("diffText encontra a menor substituição", () => {
  assert.equal(diffText("abc", "abc"), null)
  assert.deepEqual(diffText("<p></p>", "<p>oi</p>"), { from: 3, to: 3, insert: "oi" })
  assert.deepEqual(diffText("color: red;", "color: blue;"), { from: 7, to: 10, insert: "blue" })
  assert.deepEqual(diffText("aaa", "aa"), { from: 2, to: 3, insert: "" })
})

test("aplicar o diff reconstrói o texto", () => {
  const pairs = [
    ["", "hello"],
    ["hello world", "hello brave new world"],
    ["função()", "funções()"],
    ["abcabc", "abc"],
  ]
  for (const [prev, next] of pairs) {
    const change = diffText(prev, next)!
    assert.equal(prev.slice(0, change.from) + change.insert + prev.slice(change.to), next)
  }
})

const recording: Pick<Recording, "initialFiles" | "initialActiveFile" | "events"> = {
  initialFiles: { "index.html": "<h1></h1>" },
  initialActiveFile: "index.html",
  events: [
    { type: "edit", t: 100, file: "index.html", from: 4, to: 4, insert: "Oi" },
    { type: "run", t: 200 },
    { type: "create", t: 300, file: "app.js", content: "" },
    { type: "edit", t: 400, file: "app.js", from: 0, to: 0, insert: "console.log(1)" },
    { type: "select", t: 500, file: "index.html" },
  ],
}

test("o replayer reproduz o estado em qualquer instante, indo e voltando", () => {
  const replayer = createReplayer(recording)
  assert.equal(replayer.stateAt(150).files["index.html"], "<h1>Oi</h1>")
  assert.equal(replayer.stateAt(450).activeFile, "app.js")
  assert.equal(replayer.stateAt(450).files["app.js"], "console.log(1)")
  assert.equal(replayer.stateAt(50).files["index.html"], "<h1></h1>")
  assert.equal(replayer.stateAt(50).files["app.js"], undefined)
  const end = replayer.stateAt(1000)
  assert.equal(end.activeFile, "index.html")
  assert.equal(end.runCount, 1)
  assert.deepEqual(end.previewFiles, { "index.html": "<h1>Oi</h1>" })
})

test("excluir o arquivo ativo seleciona outro", () => {
  const state = applyEvent(initialState({ initialFiles: { "a.js": "", "b.js": "" }, initialActiveFile: "a.js" }), {
    type: "delete",
    t: 0,
    file: "a.js",
  })
  assert.equal(state.activeFile, "b.js")
})

test("cortes são normalizados e mapeiam tempo real ↔ tempo da aula", () => {
  const cuts = normalizeCuts(
    [
      { id: "b", start: 5000, end: 7000 },
      { id: "a", start: 1000, end: 2000 },
      { id: "c", start: 6500, end: 8000 },
      { id: "d", start: 9500, end: 12000 },
    ],
    10000,
  )
  assert.deepEqual(
    cuts.map((cut) => [cut.start, cut.end]),
    [
      [1000, 2000],
      [5000, 8000],
      [9500, 10000],
    ],
  )
  assert.equal(virtualDuration(10000, cuts), 5500)
  assert.equal(skipCuts(1500, cuts), 2000)
  assert.equal(skipCuts(3000, cuts), 3000)
  assert.equal(realToVirtual(3000, cuts), 2000)
  assert.equal(realToVirtual(9000, cuts), 5000)
  for (const v of [0, 999, 1000, 2500, 4000, 5000]) {
    assert.equal(realToVirtual(virtualToReal(v, cuts), cuts), v)
  }
})

test("legenda ativa respeita início e duração", () => {
  const captions = [
    { id: "1", t: 0, duration: 1000, text: "a" },
    { id: "2", t: 1500, duration: 1000, text: "b" },
  ]
  assert.equal(captionAt(captions, 500)?.text, "a")
  assert.equal(captionAt(captions, 1200), null)
  assert.equal(captionAt(captions, 2000)?.text, "b")
})

test("preview embute CSS e JS do projeto e resolve caminhos relativos", () => {
  assert.equal(resolvePath("index.html", "./css/app.css"), "css/app.css")
  assert.equal(resolvePath("pages/sobre.html", "../styles.css"), "styles.css")
  assert.equal(resolvePath("index.html", "https://cdn.com/x.js"), null)

  const html = buildPreviewDocument(
    {
      "index.html": '<html><head><link rel="stylesheet" href="styles.css"></head><body><script src="script.js"></script></body></html>',
      "styles.css": "h1 { color: red }",
      "script.js": 'console.log("</script>")',
    },
    "token",
  )
  assert.match(html, /<style data-file="styles.css">\s*h1 \{ color: red \}/)
  assert.match(html, /data-file="script.js">\s*console\.log\("<\\\/script>"\)/)
  assert.match(html, /kodable-preview/)
})
