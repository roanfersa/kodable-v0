"use client"

import { useEffect, useRef } from "react"
import { basicSetup } from "codemirror"
import { css } from "@codemirror/lang-css"
import { html } from "@codemirror/lang-html"
import { javascript } from "@codemirror/lang-javascript"
import { Annotation, Compartment, EditorState, type Extension } from "@codemirror/state"
import { EditorView, keymap } from "@codemirror/view"
import { indentWithTab } from "@codemirror/commands"
import { oneDark } from "@codemirror/theme-one-dark"

import { diffText, languageOf } from "@/lib/recording/engine"
import { cn } from "@/lib/utils"

/** Marca transações vindas da reprodução (e não do teclado do usuário). */
const External = Annotation.define<boolean>()

const theme = EditorView.theme(
  {
    "&": { backgroundColor: "#121212", color: "#e2e8f0" },
    ".cm-gutters": { backgroundColor: "#0d0d0d", borderRight: "1px solid #1e293b", color: "#475569" },
    ".cm-activeLineGutter": { backgroundColor: "#151a16", color: "#94a3b8" },
    ".cm-activeLine": { backgroundColor: "#4ade800a" },
    ".cm-cursor, .cm-dropCursor": { borderLeftColor: "#4ade80", borderLeftWidth: "2px" },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": {
      backgroundColor: "#4ade8033 !important",
    },
  },
  { dark: true },
)

/** Durante a reprodução o cursor do instrutor fica visível mesmo sem foco. */
const playbackCursor = EditorView.theme({
  ".cm-cursorLayer": { animation: "none !important" },
  ".cm-cursorLayer .cm-cursor": { display: "block !important" },
})

function languageExtension(file: string): Extension {
  switch (languageOf(file)) {
    case "html":
      return html()
    case "css":
      return css()
    case "javascript":
      return javascript()
    case "json":
      return javascript({ jsx: false, typescript: false })
    default:
      return []
  }
}

type CodeEditorProps = {
  file: string
  value: string
  onChange?: (value: string) => void
  readOnly?: boolean
  /** Posição do cursor a mostrar quando o conteúdo muda por fora (reprodução). */
  cursor?: number | null
  /** Mostra o cursor mesmo sem foco (modo reprodução). */
  showCursor?: boolean
  className?: string
}

export function CodeEditor({ file, value, onChange, readOnly, cursor, showCursor, className }: CodeEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const onChangeRef = useRef(onChange)
  const compartments = useRef({ language: new Compartment(), readOnly: new Compartment(), cursor: new Compartment() })

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  // Cria o editor uma vez por arquivo (o componente pai usa `key={file}`).
  useEffect(() => {
    if (!hostRef.current) return
    const { language, readOnly: readOnlyCompartment, cursor: cursorCompartment } = compartments.current
    const view = new EditorView({
      parent: hostRef.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          keymap.of([indentWithTab]),
          oneDark,
          theme,
          language.of(languageExtension(file)),
          readOnlyCompartment.of([EditorState.readOnly.of(!!readOnly), EditorView.editable.of(!readOnly)]),
          cursorCompartment.of(showCursor ? playbackCursor : []),
          EditorView.updateListener.of((update) => {
            if (!update.docChanged) return
            const external = update.transactions.some((transaction) => transaction.annotation(External))
            if (!external) onChangeRef.current?.(update.state.doc.toString())
          }),
        ],
      }),
    })
    viewRef.current = view
    return () => {
      view.destroy()
      viewRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- o editor é recriado só quando o arquivo muda
  }, [file])

  // Conteúdo alterado por fora: aplica só a diferença, para o cursor "digitar".
  useEffect(() => {
    const view = viewRef.current
    if (!view) return
    const current = view.state.doc.toString()
    const change = diffText(current, value)
    if (!change) return
    const anchor = Math.min(cursor ?? change.from + change.insert.length, value.length)
    view.dispatch({
      changes: change,
      selection: { anchor },
      scrollIntoView: true,
      annotations: External.of(true),
    })
  }, [value, cursor])

  useEffect(() => {
    viewRef.current?.dispatch({
      effects: [
        compartments.current.readOnly.reconfigure([
          EditorState.readOnly.of(!!readOnly),
          EditorView.editable.of(!readOnly),
        ]),
        compartments.current.cursor.reconfigure(showCursor ? playbackCursor : []),
      ],
    })
  }, [readOnly, showCursor])

  return <div ref={hostRef} className={cn("h-full w-full overflow-hidden", className)} />
}
