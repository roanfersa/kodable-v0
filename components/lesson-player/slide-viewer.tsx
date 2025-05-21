"use client"

interface SlideViewerProps {
  expanded: boolean
}

export function SlideViewer({ expanded }: SlideViewerProps) {
  // In a real implementation, you would load slides from an API or props
  const currentSlide = {
    type: "image",
    content: "/placeholder.svg?height=400&width=600",
    caption: "HTML, CSS, and JavaScript are the building blocks of the web",
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#f5f5f5] p-4">
      <img
        src={currentSlide.content || "/placeholder.svg"}
        alt="Slide"
        className={`object-contain ${expanded ? "max-h-[60vh]" : "max-h-16"}`}
      />
      {expanded && <p className="mt-4 text-center text-sm text-slate-800">{currentSlide.caption}</p>}
    </div>
  )
}
