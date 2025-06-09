"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Code,
  FolderClosed,
  Plus,
  Terminal,
  Maximize2,
  Minimize2,
  X,
  Play,
  Pause,
  Square,
  Laptop,
  Presentation,
  ChevronRight,
  Volume2,
  Volume1,
  VolumeX,
  Settings,
  Circle,
  Zap,
  FileText,
  Folder,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Slider } from "@/components/ui/slider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Resizable } from "@/components/lesson-player/resizable"
import { Draggable } from "@/components/lesson-player/draggable"
import { FileExplorer } from "@/components/lesson-player/file-explorer"
import { CodeEditor } from "@/components/lesson-player/code-editor"
import { Console } from "@/components/lesson-player/console"
import { SlideViewer } from "@/components/lesson-player/slide-viewer"
import { BrowserPreview } from "@/components/lesson-player/browser-preview"

export default function RecordingPage() {
  const router = useRouter()
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [recordingEvents, setRecordingEvents] = useState<any[]>([])
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [showFileExplorer, setShowFileExplorer] = useState(true)
  const [showConsole, setShowConsole] = useState(true)
  const [showBrowser, setShowBrowser] = useState(false)
  const [showSlideViewer, setShowSlideViewer] = useState(true)
  const [isSlideExpanded, setIsSlideExpanded] = useState(false)
  const [showChallengeDialog, setShowChallengeDialog] = useState(false)
  const progressBarRef = useRef<HTMLDivElement>(null)

  // Current file state
  const [currentFile, setCurrentFile] = useState("index.html")
  const [files, setFiles] = useState({
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First Page</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Hello World!</h1>
  <p>Welcome to my website.</p>
  <script src="script.js"></script>
</body>
</html>`,
    "styles.css": `body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
  background-color: #f5f5f5;
}

h1 {
  color: #333;
}`,
    "script.js": `// JavaScript goes here
console.log("Hello from JavaScript!");

document.addEventListener("DOMContentLoaded", function() {
  console.log("DOM fully loaded!");
});`,
  })

  // Lesson metadata
  const lessonData = {
    course: "Frontend Path",
    module: "Web dev basics",
    lesson: "Module 2 intro - web dev basics",
  }

  // Challenges configurados previamente
  const [availableChallenges, setAvailableChallenges] = useState([
    {
      id: 1,
      title: "Adicionar um parágrafo",
      description: "Adicione um parágrafo com a classe 'destaque' e o texto 'Este é um parágrafo destacado'",
      time: 90,
    },
    {
      id: 2,
      title: "Estilizar o parágrafo",
      description: "Adicione um estilo CSS para a classe 'destaque' com cor de fundo e borda",
      time: 150,
    },
  ])

  // Format time as mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  // Handle recording controls
  const startRecording = () => {
    setIsRecording(true)
    setIsPaused(false)
    // Aqui você iniciaria a gravação dos eventos do DOM
    console.log("Iniciando gravação de eventos do DOM...")
  }

  const pauseRecording = () => {
    setIsPaused(true)
    console.log("Pausando gravação...")
  }

  const resumeRecording = () => {
    setIsPaused(false)
    console.log("Retomando gravação...")
  }

  const stopRecording = () => {
    setIsRecording(false)
    setIsPaused(false)
    console.log("Parando gravação...")
    // Redirecionar para a tela de edição
    router.push("/gravador/editing")
  }

  // Handle volume change
  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0])
    if (value[0] === 0) {
      setIsMuted(true)
    } else if (isMuted) {
      setIsMuted(false)
    }
  }

  // Toggle mute
  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  // Update time when recording
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setCurrentTime((prev) => prev + 1)
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isRecording, isPaused])

  // Handle file content change
  const handleFileChange = (content: string) => {
    setFiles((prev) => ({
      ...prev,
      [currentFile]: content,
    }))

    // Gravar evento de mudança de código
    if (isRecording && !isPaused) {
      const event = {
        type: "code_change",
        timestamp: currentTime,
        file: currentFile,
        content: content,
      }
      setRecordingEvents((prev) => [...prev, event])
    }
  }

  // Handle back button
  const handleBack = () => {
    router.push("/gravador")
  }

  // Toggle browser preview
  const handleBrowserPreview = () => {
    setShowBrowser(!showBrowser)
  }

  // Insert challenge at current time
  const insertChallenge = (challengeId: number) => {
    const challenge = availableChallenges.find((c) => c.id === challengeId)
    if (challenge && isRecording) {
      const event = {
        type: "challenge",
        timestamp: currentTime,
        challenge: challenge,
      }
      setRecordingEvents((prev) => [...prev, event])
      setShowChallengeDialog(false)
      console.log("Desafio inserido:", challenge)
    }
  }

  // Get volume icon based on volume level
  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return <VolumeX className="h-4 w-4" />
    if (volume < 50) return <Volume1 className="h-4 w-4" />
    return <Volume2 className="h-4 w-4" />
  }

  // Execute code function
  const executeCode = () => {
    // Sempre abre o browser preview se não estiver aberto
    if (!showBrowser) {
      setShowBrowser(true)
    }

    // Gravar evento de execução se estiver gravando
    if (isRecording && !isPaused) {
      const event = {
        type: "code_execution",
        timestamp: currentTime,
        files: { ...files },
      }
      setRecordingEvents((prev) => [...prev, event])
    }

    console.log("Executando código...")
  }

  // Handle create file
  const handleCreateFile = (fileName: string, folderPath?: string) => {
    const fullPath = folderPath ? `${folderPath}/${fileName}` : fileName

    // Get default content based on file extension
    let defaultContent = ""
    if (fileName.endsWith(".html")) {
      defaultContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
  
</body>
</html>`
    } else if (fileName.endsWith(".css")) {
      defaultContent = `/* CSS styles */
`
    } else if (fileName.endsWith(".js")) {
      defaultContent = `// JavaScript code
`
    } else if (fileName.endsWith(".json")) {
      defaultContent = `{
  
}`
    }

    setFiles((prev) => ({
      ...prev,
      [fullPath]: defaultContent,
    }))

    // Switch to the new file
    setCurrentFile(fullPath)

    // Record file creation event
    if (isRecording && !isPaused) {
      const event = {
        type: "file_created",
        timestamp: currentTime,
        file: fullPath,
        content: defaultContent,
      }
      setRecordingEvents((prev) => [...prev, event])
    }

    console.log(`Created file: ${fullPath}`)
  }

  // Handle create folder
  const handleCreateFolder = (folderName: string, parentPath?: string) => {
    const fullPath = parentPath ? `${parentPath}/${folderName}` : folderName

    // Create a placeholder file to ensure the folder exists in our structure
    const placeholderFile = `${fullPath}/.gitkeep`
    setFiles((prev) => ({
      ...prev,
      [placeholderFile]: "# This file keeps the folder in version control",
    }))

    // Record folder creation event
    if (isRecording && !isPaused) {
      const event = {
        type: "folder_created",
        timestamp: currentTime,
        folder: fullPath,
      }
      setRecordingEvents((prev) => [...prev, event])
    }

    console.log(`Created folder: ${fullPath}`)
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
            <Code className="mr-2 h-4 w-4 text-[#4ade80]" />
            <span className="text-slate-400">/</span>
            <span className="mx-1 text-slate-300">{lessonData.course}</span>
            <span className="text-slate-400">/</span>
            <span className="mx-1 text-slate-300">{lessonData.module}</span>
            <span className="text-slate-400">/</span>
            <span className="mx-1 text-slate-300">{lessonData.lesson}</span>
          </div>

          {/* Recording indicator */}
          {isRecording && (
            <div className="flex items-center gap-2 ml-4 px-3 py-1 bg-red-900/20 border border-red-800 rounded-md">
              <div className={`h-2 w-2 rounded-full ${isPaused ? "bg-yellow-500" : "bg-red-500 animate-pulse"}`}></div>
              <span className="text-sm font-medium">
                {isPaused ? "PAUSADO" : "GRAVANDO"} {formatTime(currentTime)}
              </span>
            </div>
          )}
        </div>

        <TooltipProvider>
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-slate-400 hover:text-slate-200"
                  onClick={() => setShowFileExplorer(!showFileExplorer)}
                >
                  <FolderClosed className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{showFileExplorer ? "Hide" : "Show"} Files</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-slate-400 hover:text-slate-200"
                  onClick={() => setShowConsole(!showConsole)}
                >
                  <Terminal className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{showConsole ? "Hide" : "Show"} Console</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-slate-400 hover:text-slate-200"
                  onClick={handleBrowserPreview}
                >
                  <Laptop className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{showBrowser ? "Hide" : "Show"} Browser</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-slate-400 hover:text-slate-200"
                  onClick={() => setShowSlideViewer(!showSlideViewer)}
                >
                  <Presentation className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{showSlideViewer ? "Hide" : "Show"} Slides</p>
              </TooltipContent>
            </Tooltip>

            {/* Botão Executar */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-[#4ade80] hover:text-[#4ade80] hover:bg-[#4ade80]/10"
                  onClick={executeCode}
                >
                  <Play className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>Executar Código</p>
              </TooltipContent>
            </Tooltip>

            {/* Challenge insertion button */}
            {isRecording && (
              <Dialog open={showChallengeDialog} onOpenChange={setShowChallengeDialog}>
                <DialogTrigger asChild>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-[#4ade80] hover:text-[#4ade80] hover:bg-[#4ade80]/10"
                      >
                        <Zap className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Inserir Desafio</p>
                    </TooltipContent>
                  </Tooltip>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-[#1a1a1a] border-slate-800">
                  <DialogHeader>
                    <DialogTitle className="text-slate-200">Inserir Desafio</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      Escolha um desafio para inserir no tempo atual ({formatTime(currentTime)})
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3">
                    {availableChallenges.map((challenge) => (
                      <div
                        key={challenge.id}
                        className="p-3 border border-slate-800 rounded-lg hover:bg-slate-800/50 cursor-pointer"
                        onClick={() => insertChallenge(challenge.id)}
                      >
                        <h4 className="font-medium text-slate-200">{challenge.title}</h4>
                        <p className="text-sm text-slate-400 mt-1">{challenge.description}</p>
                      </div>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </TooltipProvider>
      </header>

      {/* Main content area */}
      <div className="relative flex flex-1 w-full overflow-hidden">
        {/* File explorer */}
        {showFileExplorer && (
          <Resizable
            direction="horizontal"
            defaultSize={240}
            minSize={180}
            maxSize={400}
            className="h-full border-r border-slate-800 bg-[#0a0a0a]"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
                <h3 className="text-sm font-medium">FILES</h3>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-slate-200">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-48 bg-[#1a1a1a] border-slate-800 text-slate-200">
                    <DropdownMenuItem
                      className="cursor-pointer hover:bg-slate-800"
                      onClick={() => handleCreateFile("new-file.html")}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      New File
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer hover:bg-slate-800"
                      onClick={() => handleCreateFolder("new-folder")}
                    >
                      <Folder className="mr-2 h-4 w-4" />
                      New Folder
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex-1 overflow-auto p-2">
                <FileExplorer
                  files={Object.keys(files)}
                  currentFile={currentFile}
                  onSelectFile={setCurrentFile}
                  onCreateFile={handleCreateFile}
                  onCreateFolder={handleCreateFolder}
                />
              </div>
            </div>
          </Resizable>
        )}

        {/* Code editor and console */}
        <div className="flex flex-1 flex-col overflow-hidden w-full">
          {/* Code editor */}
          <div className={`flex-1 overflow-hidden w-full ${showConsole ? "" : "h-full"}`}>
            <CodeEditor
              value={files[currentFile] || ""}
              onChange={handleFileChange}
              language={
                currentFile.endsWith(".html")
                  ? "html"
                  : currentFile.endsWith(".css")
                    ? "css"
                    : currentFile.endsWith(".js")
                      ? "javascript"
                      : currentFile.endsWith(".json")
                        ? "json"
                        : "plaintext"
              }
              filename={currentFile}
            />
          </div>

          {/* Console */}
          {showConsole && (
            <Resizable
              direction="vertical"
              defaultSize={200}
              minSize={100}
              maxSize={500}
              className="border-t border-slate-800 bg-[#0a0a0a] w-full"
            >
              <Console />
            </Resizable>
          )}
        </div>

        {/* Browser preview - Draggable and Resizable */}
        {showBrowser && (
          <Draggable defaultPosition={{ x: window.innerWidth - 450, y: 50 }}>
            <Resizable
              direction="both"
              defaultSize={{ width: 400, height: 500 }}
              minSize={{ width: 320, height: 240 }}
              maxSize={{ width: 800, height: 700 }}
              className="absolute z-10 overflow-hidden rounded border border-slate-700 bg-white shadow-lg"
            >
              <div className="flex h-8 items-center justify-between bg-[#1a1a1a] px-2" data-drag-handle>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-800">
                    <ChevronRight className="h-3 w-3" />
                  </div>
                  <span>/index.html</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-slate-400 hover:text-slate-200"
                  onClick={() => setShowBrowser(false)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
              <div className="flex-1 h-[calc(100%-2rem)]">
                <BrowserPreview html={files["index.html"]} css={files["styles.css"]} js={files["script.js"]} />
              </div>
            </Resizable>
          </Draggable>
        )}

        {/* Slide viewer */}
        {showSlideViewer && (
          <div
            className={`absolute ${
              isSlideExpanded ? "inset-0 z-20 flex items-center justify-center bg-black/80" : "bottom-4 left-4 z-10"
            }`}
          >
            <div
              className={`overflow-hidden rounded border border-slate-700 bg-[#1a1a1a] ${
                isSlideExpanded ? "h-[80vh] w-[80vw]" : "h-32 w-48"
              }`}
            >
              <div className="flex h-8 items-center justify-between bg-[#0a0a0a] px-2" data-drag-handle>
                <span className="text-xs text-slate-400">Slide</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-slate-400 hover:text-slate-200"
                  onClick={() => setIsSlideExpanded(!isSlideExpanded)}
                >
                  {isSlideExpanded ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
                </Button>
              </div>
              <SlideViewer expanded={isSlideExpanded} />
            </div>
          </div>
        )}
      </div>

      {/* Recording controls */}
      <div className="flex h-14 items-center justify-between border-t border-slate-800 bg-[#0a0a0a] px-4 w-full">
        <div className="flex items-center gap-2">
          {!isRecording ? (
            <Button onClick={startRecording} className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2">
              <Circle className="h-4 w-4 fill-current" />
              Iniciar Gravação
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              {!isPaused ? (
                <Button
                  onClick={pauseRecording}
                  variant="outline"
                  className="border-yellow-600 text-yellow-600 hover:bg-yellow-600/10"
                >
                  <Pause className="h-4 w-4" />
                  Pausar
                </Button>
              ) : (
                <Button onClick={resumeRecording} className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">
                  <Play className="h-4 w-4" />
                  Continuar
                </Button>
              )}
              <Button
                onClick={stopRecording}
                variant="outline"
                className="border-red-600 text-red-600 hover:bg-red-600/10"
              >
                <Square className="h-4 w-4" />
                Parar e Editar
              </Button>
            </div>
          )}

          <div className="flex items-center gap-2 text-xs text-slate-400 ml-4">
            <span>Tempo: {formatTime(currentTime)}</span>
            <span>•</span>
            <span>Eventos: {recordingEvents.length}</span>
          </div>
        </div>

        <div className="flex-1 px-4">
          {/* Progress indicator */}
          <div className="h-1.5 w-full rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-[#4ade80]" style={{ width: "0%" }} />
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Volume control */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-slate-200"
              onClick={toggleMute}
            >
              {getVolumeIcon()}
            </Button>
            <div className="w-20">
              <Slider
                value={[isMuted ? 0 : volume]}
                min={0}
                max={100}
                step={1}
                onValueChange={handleVolumeChange}
                className="h-1.5"
              />
            </div>
          </div>

          {/* Settings dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-200">
                <Settings className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-[#1a1a1a] border-slate-800 text-slate-200">
              <DropdownMenuLabel>Configurações de Gravação</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-slate-800" />

              <DropdownMenuCheckboxItem className="cursor-pointer hover:bg-slate-800">
                Gravar áudio do microfone
              </DropdownMenuCheckboxItem>

              <DropdownMenuCheckboxItem className="cursor-pointer hover:bg-slate-800">
                Gravar cliques do mouse
              </DropdownMenuCheckboxItem>

              <DropdownMenuCheckboxItem className="cursor-pointer hover:bg-slate-800">
                Gravar teclas pressionadas
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
