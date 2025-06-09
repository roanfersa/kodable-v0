"use client"

import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ExecuteButtonProps {
  onClick: () => void
  isExecuting?: boolean
}

export function ExecuteButton({ onClick, isExecuting = false }: ExecuteButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={isExecuting}
      className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90 flex items-center gap-1"
    >
      <Play className="h-4 w-4" />
      Executar
    </Button>
  )
}
