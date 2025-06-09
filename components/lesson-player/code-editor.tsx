"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface CodeEditorProps {
  value: string
  onChange: (value: string) => void
  language: string
  filename: string
  className?: string
}

export function CodeEditor({ value, onChange, language, filename, className }: CodeEditorProps) {
  const editorRef = useRef<HTMLTextAreaElement>(null)
  const lineNumbersRef = useRef<HTMLDivElement>(null)
  const [lineCount, setLineCount] = useState(1)

  // Update line numbers when value changes
  useEffect(() => {
    const lines = value.split("\n").length
    setLineCount(lines)

    if (lineNumbersRef.current) {
      lineNumbersRef.current.innerHTML = Array(lines)
        .fill(0)
        .map((_, i) => `<div class="px-2 text-right">${i + 1}</div>`)
        .join("")
    }
  }, [value])

  // Sync scroll between textarea and line numbers
  useEffect(() => {
    const handleScroll = () => {
      if (editorRef.current && lineNumbersRef.current) {
        lineNumbersRef.current.scrollTop = editorRef.current.scrollTop
      }
    }

    const editor = editorRef.current
    editor?.addEventListener("scroll", handleScroll)

    return () => {
      editor?.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Handle tab key in textarea
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault()
      const start = editorRef.current!.selectionStart
      const end = editorRef.current!.selectionEnd

      // Insert tab at cursor position
      const newValue = value.substring(0, start) + "  " + value.substring(end)
      onChange(newValue)

      // Move cursor after the inserted tab
      setTimeout(() => {
        editorRef.current!.selectionStart = start + 2
        editorRef.current!.selectionEnd = start + 2
      }, 0)
    }
  }

  // Get syntax highlighting class based on language
  const getSyntaxClass = () => {
    switch (language) {
      case "html":
        return "text-orange-400"
      case "css":
        return "text-blue-400"
      case "javascript":
        return "text-yellow-400"
      default:
        return "text-slate-300"
    }
  }

  return (
    <div className={cn("flex h-full w-full flex-col", className)}>
      <div className="flex h-8 w-full items-center justify-between border-b border-slate-800 bg-[#0a0a0a] px-4">
        <div className={cn("text-sm font-medium", getSyntaxClass())}>{filename}</div>
      </div>
      <div className="flex flex-1 w-full overflow-hidden">
        <div
          ref={lineNumbersRef}
          className="w-12 flex-shrink-0 overflow-hidden border-r border-slate-800 bg-[#0a0a0a] py-2 text-xs text-slate-600 select-none"
        />
        <textarea
          ref={editorRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 w-full resize-none bg-[#121212] p-2 font-mono text-sm text-slate-300 outline-none leading-5"
          spellCheck="false"
          wrap="off"
        />
      </div>
    </div>
  )
}
