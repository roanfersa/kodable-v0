"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"

type Direction = "horizontal" | "vertical" | "both"
type Size = number | { width: number; height: number }

interface ResizableProps {
  children: React.ReactNode
  direction: Direction
  defaultSize: Size
  minSize?: Size
  maxSize?: Size
  className?: string
}

export function Resizable({ children, direction, defaultSize, minSize, maxSize, className }: ResizableProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ width: number; height: number }>(
    typeof defaultSize === "number"
      ? direction === "horizontal"
        ? { width: defaultSize, height: 0 }
        : { width: 0, height: defaultSize }
      : defaultSize,
  )
  const [resizing, setResizing] = useState(false)
  const startPosRef = useRef({ x: 0, y: 0 })
  const startSizeRef = useRef({ width: 0, height: 0 })

  // Convert min/max sizes to objects
  const minSizeObj =
    typeof minSize === "number"
      ? direction === "horizontal"
        ? { width: minSize, height: 0 }
        : { width: 0, height: minSize }
      : minSize || { width: 100, height: 100 }

  const maxSizeObj =
    typeof maxSize === "number"
      ? direction === "horizontal"
        ? { width: maxSize, height: 0 }
        : { width: 0, height: maxSize }
      : maxSize || { width: 2000, height: 2000 }

  // Handle mouse down on resize handle
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    setResizing(true)
    startPosRef.current = { x: e.clientX, y: e.clientY }
    startSizeRef.current = { ...size }
  }

  // Handle mouse move for resizing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!resizing) return

      const deltaX = e.clientX - startPosRef.current.x
      const deltaY = e.clientY - startPosRef.current.y

      let newWidth = startSizeRef.current.width
      let newHeight = startSizeRef.current.height

      if (direction === "horizontal" || direction === "both") {
        newWidth = startSizeRef.current.width + deltaX
        newWidth = Math.max(minSizeObj.width, Math.min(maxSizeObj.width, newWidth))
      }

      if (direction === "vertical" || direction === "both") {
        newHeight = startSizeRef.current.height + deltaY
        newHeight = Math.max(minSizeObj.height, Math.min(maxSizeObj.height, newHeight))
      }

      setSize({ width: newWidth, height: newHeight })
    }

    const handleMouseUp = () => {
      setResizing(false)
    }

    if (resizing) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [resizing, direction, minSizeObj, maxSizeObj])

  // Apply styles based on direction
  const style: React.CSSProperties = {}

  if (direction === "horizontal" || direction === "both") {
    style.width = `${size.width}px`
  }

  if (direction === "vertical" || direction === "both") {
    style.height = `${size.height}px`
  }

  return (
    <div ref={containerRef} className={cn("relative", className)} style={style}>
      {children}

      {direction === "horizontal" && (
        <div
          className="absolute right-0 top-0 h-full w-1 cursor-ew-resize bg-transparent hover:bg-[#4ade80]/30"
          onMouseDown={handleMouseDown}
        />
      )}

      {direction === "vertical" && (
        <div
          className="absolute bottom-0 left-0 h-1 w-full cursor-ns-resize bg-transparent hover:bg-[#4ade80]/30"
          onMouseDown={handleMouseDown}
        />
      )}

      {direction === "both" && (
        <>
          <div
            className="absolute right-0 top-0 h-full w-1 cursor-ew-resize bg-transparent hover:bg-[#4ade80]/30"
            onMouseDown={handleMouseDown}
          />
          <div
            className="absolute bottom-0 left-0 h-1 w-full cursor-ns-resize bg-transparent hover:bg-[#4ade80]/30"
            onMouseDown={handleMouseDown}
          />
          <div
            className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize bg-transparent hover:bg-[#4ade80]/30"
            onMouseDown={handleMouseDown}
          />
        </>
      )}
    </div>
  )
}
