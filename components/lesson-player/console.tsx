"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Terminal, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Console() {
  const [logs, setLogs] = useState<{ type: string; content: string }[]>([
    { type: "info", content: "> Console initialized" },
    { type: "log", content: "> Type your commands here" },
  ])
  const [input, setInput] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const logsContainerRef = useRef<HTMLDivElement>(null)

  // Scroll to bottom when logs change
  useEffect(() => {
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight
    }
  }, [logs])

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  // Handle command execution
  const executeCommand = () => {
    if (!input.trim()) return

    // Add command to logs
    setLogs((prev) => [...prev, { type: "command", content: `> ${input}` }])

    try {
      // Execute command and get result
      const result = eval(input)
      setLogs((prev) => [
        ...prev,
        {
          type: typeof result,
          content: result !== undefined ? String(result) : "undefined",
        },
      ])
    } catch (error) {
      setLogs((prev) => [
        ...prev,
        {
          type: "error",
          content: error instanceof Error ? error.message : String(error),
        },
      ])
    }

    setInput("")
  }

  // Handle key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand()
    }
  }

  // Clear console
  const clearConsole = () => {
    setLogs([{ type: "info", content: "> Console cleared" }])
  }

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-slate-400" />
          <h3 className="text-sm font-medium">CONSOLE</h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-slate-400 hover:text-slate-200"
          onClick={clearConsole}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <div ref={logsContainerRef} className="flex-1 w-full overflow-auto bg-[#0a0a0a] p-2 font-mono text-xs">
        {logs.map((log, index) => (
          <div
            key={index}
            className={`mb-1 ${
              log.type === "error"
                ? "text-red-400"
                : log.type === "info"
                  ? "text-blue-400"
                  : log.type === "command"
                    ? "text-[#4ade80]"
                    : "text-slate-300"
            }`}
          >
            {log.content}
          </div>
        ))}
      </div>
      <div className="flex items-center w-full border-t border-slate-800 bg-[#0a0a0a] px-2">
        <span className="text-[#4ade80] text-xs font-mono">&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 w-full bg-transparent px-2 py-2 text-xs font-mono text-slate-300 outline-none"
          placeholder="Type your command here..."
        />
      </div>
    </div>
  )
}
