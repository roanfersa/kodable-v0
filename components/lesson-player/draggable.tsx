"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"

interface DraggableProps {
  children: React.ReactNode
  defaultPosition?: { x: number; y: number }
  className?: string
}

export function Draggable({ children, defaultPosition = { x: 0, y: 0 }, className }: DraggableProps) {
  const [position, setPosition] = useState(defaultPosition)
  const [dragging, setDragging] = useState(false)
  const startPosRef = useRef({ x: 0, y: 0 })
  const startDragPosRef = useRef({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  // Handle mouse down on draggable element
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only start dragging if clicking on an element with data-drag-handle attribute
    if ((e.target as HTMLElement).closest("[data-drag-handle]")) {
      e.preventDefault()
      setDragging(true)
      startPosRef.current = { x: e.clientX, y: e.clientY }
      startDragPosRef.current = { ...position }
    }
  }

  // Handle mouse move for dragging
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragging) return

      const deltaX = e.clientX - startPosRef.current.x
      const deltaY = e.clientY - startPosRef.current.y

      setPosition({
        x: startDragPosRef.current.x + deltaX,
        y: startDragPosRef.current.y + deltaY,
      })
    }

    const handleMouseUp = () => {
      setDragging(false)
    }

    if (dragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [dragging])

  return (
    <div
      ref={containerRef}
      className={cn("absolute", className)}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
      onMouseDown={handleMouseDown}
    >
      {children}
    </div>
  )
}
