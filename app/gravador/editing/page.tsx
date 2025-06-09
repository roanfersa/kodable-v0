"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Code,
  Play,
  Pause,
  Scissors,
  Trash2,
  Save,
  Download,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
  SkipBack,
  SkipForward,
  Edit3,
  Zap,
  Eye,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function EditingPage() {
  const router = useRouter()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(299) // 4:59 in seconds
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [selectedSegment, setSelectedSegment] = useState<{ start: number; end: number } | null>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  // Dados simulados da gravação
  const [recordingData, setRecordingData] = useState({
    title: "Introdução ao HTML - Aula 1",
    course: "Desenvolvimento Web Frontend",
    duration: 299,
    events: [
      { type: "code_change", timestamp: 15, file: "index.html", description: "Adicionou estrutura HTML básica" },
      { type: "challenge", timestamp: 90, title: "Adicionar um parágrafo", description: "Desafio inserido" },
      { type: "code_change", timestamp: 120, file: "styles.css", description: "Adicionou estilos CSS" },
      { type: "challenge", timestamp: 180, title: "Estilizar o parágrafo", description: "Segundo desafio" },
      { type: "code_change", timestamp: 240, file: "script.js", description: "Adicionou JavaScript" },
    ],
    segments: [
      { id: 1, start: 0, end: 90, type: "content", title: "Introdução" },
      { id: 2, start: 90, end: 120, type: "challenge", title: "Desafio 1" },
      { id: 3, start: 120, end: 180, type: "content", title: "CSS Básico" },
      { id: 4, start: 180, end: 240, type: "challenge", title: "Desafio 2" },
      { id: 5, start: 240, end: 299, type: "content", title: "JavaScript" },
    ],
  })

  // Format time as mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  // Handle play/pause
  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  // Handle timeline click
  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (timelineRef.current) {
      const rect = timelineRef.current.getBoundingClientRect()
      const clickPosition = e.clientX - rect.left
      const percentage = clickPosition / rect.width
      const newTime = Math.floor(percentage * duration)
      setCurrentTime(newTime)
    }
  }

  // Handle segment selection
  const selectSegment = (start: number, end: number) => {
    setSelectedSegment({ start, end })
  }

  // Handle cut segment
  const cutSegment = () => {
    if (selectedSegment) {
      // Lógica para cortar o segmento selecionado
      console.log("Cortando segmento:", selectedSegment)
      setSelectedSegment(null)
    }
  }

  // Handle delete segment
  const deleteSegment = () => {
    if (selectedSegment) {
      // Lógica para deletar o segmento selecionado
      console.log("Deletando segmento:", selectedSegment)
      setSelectedSegment(null)
    }
  }

  // Handle save lesson
  const saveLesson = () => {
    console.log("Salvando aula editada...")
    router.push("/instructor/cursos")
  }

  // Handle back button
  const handleBack = () => {
    router.push("/gravador/recording")
  }

  return (
    <div className="flex h-screen w-screen flex-col bg-[#121212] text-slate-200 overflow-hidden">
      {/* Top navigation bar */}
      <header className="flex h-12 items-center justify-between border-b border-slate-800 bg-[#0a0a0a] px-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-400 hover:text-slate-200"
            onClick={handleBack}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>

          <div className="flex items-center text-sm">
            <Edit3 className="mr-2 h-4 w-4 text-[#4ade80]" />
            <span className="text-slate-300">Editando:</span>
            <span className="mx-2 text-slate-200 font-medium">{recordingData.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800">
            <Eye className="mr-1 h-4 w-4" />
            Pré-visualizar
          </Button>
          <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" onClick={saveLesson}>
            <Save className="mr-1 h-4 w-4" />
            Salvar Aula
          </Button>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Timeline and editing area */}
        <div className="flex-1 flex flex-col">
          {/* Video preview area */}
          <div className="h-64 bg-[#0a0a0a] border-b border-slate-800 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#4ade80]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="h-8 w-8 text-[#4ade80]" />
              </div>
              <h3 className="text-lg font-medium mb-2">Pré-visualização da Aula</h3>
              <p className="text-slate-400 text-sm">
                Clique em play para ver como a aula será reproduzida para os alunos
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="flex-1 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Timeline da Aula</h3>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.25))}>
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <span className="text-sm text-slate-400">{Math.round(zoomLevel * 100)}%</span>
                <Button variant="ghost" size="icon" onClick={() => setZoomLevel(Math.min(3, zoomLevel + 0.25))}>
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Timeline ruler */}
            <div className="mb-2">
              <div className="flex justify-between text-xs text-slate-400">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i}>{formatTime((duration / 5) * i)}</span>
                ))}
              </div>
            </div>

            {/* Timeline track */}
            <div
              ref={timelineRef}
              className="relative h-16 bg-slate-800 rounded cursor-pointer mb-4"
              onClick={handleTimelineClick}
              style={{ transform: `scaleX(${zoomLevel})`, transformOrigin: "left" }}
            >
              {/* Segments */}
              {recordingData.segments.map((segment) => (
                <div
                  key={segment.id}
                  className={`absolute h-full rounded border-2 cursor-pointer transition-all ${
                    segment.type === "content"
                      ? "bg-[#4ade80]/20 border-[#4ade80]/50"
                      : "bg-yellow-500/20 border-yellow-500/50"
                  } ${
                    selectedSegment?.start === segment.start && selectedSegment?.end === segment.end
                      ? "ring-2 ring-[#4ade80]"
                      : ""
                  }`}
                  style={{
                    left: `${(segment.start / duration) * 100}%`,
                    width: `${((segment.end - segment.start) / duration) * 100}%`,
                  }}
                  onClick={(e) => {
                    e.stopPropagation()
                    selectSegment(segment.start, segment.end)
                  }}
                >
                  <div className="p-1 text-xs font-medium truncate">{segment.title}</div>
                </div>
              ))}

              {/* Current time indicator */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                style={{ left: `${(currentTime / duration) * 100}%` }}
              >
                <div className="absolute -top-2 -left-2 w-4 h-4 bg-red-500 rounded-full"></div>
              </div>

              {/* Selection overlay */}
              {selectedSegment && (
                <div
                  className="absolute top-0 bottom-0 bg-[#4ade80]/10 border-2 border-[#4ade80] rounded"
                  style={{
                    left: `${(selectedSegment.start / duration) * 100}%`,
                    width: `${((selectedSegment.end - selectedSegment.start) / duration) * 100}%`,
                  }}
                />
              )}
            </div>

            {/* Events track */}
            <div className="relative h-8 bg-slate-900 rounded mb-4">
              {recordingData.events.map((event, index) => (
                <div
                  key={index}
                  className="absolute top-1 w-6 h-6 rounded-full flex items-center justify-center text-xs cursor-pointer"
                  style={{
                    left: `${(event.timestamp / duration) * 100}%`,
                    backgroundColor: event.type === "challenge" ? "#eab308" : "#4ade80",
                  }}
                  title={`${event.type === "challenge" ? event.title : event.description} (${formatTime(
                    event.timestamp,
                  )})`}
                >
                  {event.type === "challenge" ? <Zap className="h-3 w-3" /> : <Code className="h-3 w-3" />}
                </div>
              ))}
            </div>

            {/* Editing tools */}
            <div className="flex items-center gap-2 mb-4">
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700 text-slate-200 hover:bg-slate-800"
                onClick={cutSegment}
                disabled={!selectedSegment}
              >
                <Scissors className="mr-1 h-4 w-4" />
                Cortar
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-red-700 text-red-400 hover:bg-red-900/20"
                onClick={deleteSegment}
                disabled={!selectedSegment}
              >
                <Trash2 className="mr-1 h-4 w-4" />
                Deletar
              </Button>
              <Separator orientation="vertical" className="h-6 bg-slate-700" />
              <span className="text-sm text-slate-400">
                {selectedSegment
                  ? `Selecionado: ${formatTime(selectedSegment.start)} - ${formatTime(selectedSegment.end)}`
                  : "Clique em um segmento para selecioná-lo"}
              </span>
            </div>
          </div>
        </div>

        {/* Right sidebar - Properties */}
        <div className="w-80 border-l border-slate-800 bg-[#0a0a0a] p-4 overflow-auto">
          <Tabs defaultValue="properties" className="w-full">
            <TabsList className="w-full border-b border-slate-800 bg-transparent">
              <TabsTrigger
                value="properties"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#4ade80] data-[state=active]:text-[#4ade80] bg-transparent"
              >
                Propriedades
              </TabsTrigger>
              <TabsTrigger
                value="events"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#4ade80] data-[state=active]:text-[#4ade80] bg-transparent"
              >
                Eventos
              </TabsTrigger>
            </TabsList>

            <TabsContent value="properties" className="space-y-4 pt-4">
              <Card className="border-slate-800 bg-[#1a1a1a]">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Informações da Aula</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label htmlFor="title" className="text-xs text-slate-400">
                      Título
                    </Label>
                    <Input
                      id="title"
                      value={recordingData.title}
                      className="bg-[#0a0a0a] border-slate-800 text-slate-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="course" className="text-xs text-slate-400">
                      Curso
                    </Label>
                    <Input
                      id="course"
                      value={recordingData.course}
                      className="bg-[#0a0a0a] border-slate-800 text-slate-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="duration" className="text-xs text-slate-400">
                      Duração
                    </Label>
                    <Input
                      id="duration"
                      value={formatTime(recordingData.duration)}
                      disabled
                      className="bg-[#0a0a0a] border-slate-800 text-slate-400"
                    />
                  </div>
                </CardContent>
              </Card>

              {selectedSegment && (
                <Card className="border-slate-800 bg-[#1a1a1a]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Segmento Selecionado</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-xs text-slate-400">Início</Label>
                      <Input
                        value={formatTime(selectedSegment.start)}
                        className="bg-[#0a0a0a] border-slate-800 text-slate-200"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-slate-400">Fim</Label>
                      <Input
                        value={formatTime(selectedSegment.end)}
                        className="bg-[#0a0a0a] border-slate-800 text-slate-200"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-slate-400">Duração</Label>
                      <Input
                        value={formatTime(selectedSegment.end - selectedSegment.start)}
                        disabled
                        className="bg-[#0a0a0a] border-slate-800 text-slate-400"
                      />
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="events" className="space-y-4 pt-4">
              <div className="space-y-2">
                {recordingData.events.map((event, index) => (
                  <Card key={index} className="border-slate-800 bg-[#1a1a1a]">
                    <CardContent className="p-3">
                      <div className="flex items-start gap-2">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                          style={{
                            backgroundColor: event.type === "challenge" ? "#eab308" : "#4ade80",
                          }}
                        >
                          {event.type === "challenge" ? <Zap className="h-3 w-3" /> : <Code className="h-3 w-3" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">
                              {event.type === "challenge" ? event.title : event.file}
                            </span>
                            <span className="text-xs text-slate-400">{formatTime(event.timestamp)}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{event.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="flex h-14 items-center justify-between border-t border-slate-800 bg-[#0a0a0a] px-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-400 hover:text-slate-200"
            onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
          >
            <SkipBack className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-400 hover:text-slate-200"
            onClick={togglePlayPause}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-400 hover:text-slate-200"
            onClick={() => setCurrentTime(Math.min(duration, currentTime + 10))}
          >
            <SkipForward className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-2 text-xs text-slate-400 ml-4">
            <span>{formatTime(currentTime)}</span>
            <span>/</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Volume control */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-slate-200"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
            <div className="w-20">
              <Slider value={[isMuted ? 0 : volume]} min={0} max={100} step={1} className="h-1.5" />
            </div>
          </div>

          <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800">
            <Download className="mr-1 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>
    </div>
  )
}
