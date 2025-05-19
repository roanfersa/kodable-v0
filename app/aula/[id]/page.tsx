"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Code, Play, Pause, RotateCcw, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LessonPage({ params }: { params: { id: string } }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showChallenge, setShowChallenge] = useState(false)
  const [code, setCode] = useState(`<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Minha Página</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 20px;
    }
    h1 {
      color: #333;
    }
    .destaque {
      color: red;
    }
  </style>
</head>
<body>
  <h1>Olá, Mundo!</h1>
  <p>Esta é minha primeira página HTML.</p>
  <p className="destaque">Este é um parágrafo destacado</p>
</body>
</html>`)

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    if (!isPlaying) {
      // Simular progresso do screencast
      const interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + 1
          if (newProgress >= 50) {
            clearInterval(interval)
            setShowChallenge(true)
            setIsPlaying(false)
            return 50
          }
          return newProgress
        })
      }, 200)
    }
  }

  const handleReset = () => {
    setProgress(0)
    setShowChallenge(false)
    setIsPlaying(false)
  }

  const handleContinue = () => {
    setShowChallenge(false)
    setIsPlaying(true)
    // Simular continuação do progresso
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 1
        if (newProgress >= 100) {
          clearInterval(interval)
          setIsPlaying(false)
          return 100
        }
        return newProgress
      })
    }, 200)
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#121212] text-slate-200">
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#121212]/95 backdrop-blur supports-[backdrop-filter]:bg-[#121212]/60">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-mono text-lg">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Progresso:</span>
              <div className="w-40 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-[#4ade80]" style={{ width: `${progress}%` }}></div>
              </div>
              <span className="text-sm font-medium text-[#4ade80]">{progress}%</span>
            </div>
            <Button variant="outline" size="sm" className="border-slate-700 text-slate-200 hover:bg-slate-800" asChild>
              <Link href="/cursos/1">
                <ArrowLeft className="mr-1 h-4 w-4" />
                Voltar ao curso
              </Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 container py-6">
        <div className="grid gap-6 lg:grid-cols-[3fr_1fr]">
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-3 py-1 text-sm font-medium text-[#4ade80]">
                Módulo 1: Introdução ao HTML
              </div>
              <h1 className="text-2xl font-bold mt-2">Estrutura básica de um documento HTML</h1>
              <p className="text-slate-400">Lição 1 de 4</p>
            </div>
            <div className="relative rounded-lg border border-slate-800 overflow-hidden">
              <div className="bg-[#1a1a1a] p-4 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handlePlayPause}
                    className="h-8 w-8 border-slate-700 text-slate-200 hover:bg-slate-800"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleReset}
                    className="h-8 w-8 border-slate-700 text-slate-200 hover:bg-slate-800"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-sm font-medium text-slate-400">Screencast Interativo</div>
              </div>
              <div className="aspect-video bg-[#0a0a0a] relative">
                <img src="/professor-explicando-html.png" alt="Screencast da aula" className="w-full h-full object-cover" />
                {showChallenge && (
                  <div className="absolute inset-0 bg-[#121212]/95 backdrop-blur-sm flex flex-col items-center justify-center p-6">
                    <div className="max-w-md text-center space-y-4">
                      <div className="inline-flex items-center rounded-full bg-[#4ade80]/10 px-3 py-1 text-sm font-medium text-[#4ade80]">
                        Desafio!
                      </div>
                      <h2 className="text-xl font-bold">Hora de praticar</h2>
                      <p className="text-slate-300">
                        Adicione um parágrafo com a classe "destaque" e o texto "Este é um parágrafo destacado" ao HTML.
                      </p>
                      <Button onClick={handleContinue} className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">
                        Continuar após resolver
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <Tabs defaultValue="editor">
              <TabsList className="w-full border-b border-slate-800 bg-transparent">
                <TabsTrigger
                  value="editor"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#4ade80] data-[state=active]:text-[#4ade80] bg-transparent"
                >
                  Editor de Código
                </TabsTrigger>
                <TabsTrigger
                  value="preview"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#4ade80] data-[state=active]:text-[#4ade80] bg-transparent"
                >
                  Visualização
                </TabsTrigger>
              </TabsList>
              <TabsContent value="editor" className="p-0 border border-slate-800 rounded-md mt-2">
                <div className="bg-[#1a1a1a] p-2 flex items-center justify-between border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-[#4ade80]" />
                    <span className="text-sm font-medium">index.html</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-[#4ade80] hover:bg-slate-800">
                    Executar
                  </Button>
                </div>
                <div className="p-4 bg-[#0a0a0a] text-slate-200 font-mono text-sm">
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-[300px] bg-[#0a0a0a] text-slate-200 font-mono text-sm resize-none focus:outline-none"
                  />
                </div>
              </TabsContent>
              <TabsContent value="preview" className="border border-slate-800 rounded-md mt-2 h-[400px] bg-white">
                <iframe srcDoc={code} title="Visualização" className="w-full h-full" sandbox="allow-scripts" />
              </TabsContent>
            </Tabs>
          </div>
          <div className="space-y-6">
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="p-4 font-medium border-b border-slate-800">Próximas Lições</div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2 rounded-lg p-2 bg-[#4ade80]/10">
                  <CheckCircle2 className="h-4 w-4 text-[#4ade80]" />
                  <span className="font-medium text-[#4ade80]">Estrutura básica de um documento HTML</span>
                </div>
                {["Tags e elementos HTML", "Formulários e inputs", "HTML semântico"].map((lesson, index) => (
                  <div key={index} className="flex items-center gap-2 rounded-lg p-2 hover:bg-slate-800/50">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-700 text-xs">
                      {index + 2}
                    </div>
                    <span>{lesson}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="p-4 font-medium border-b border-slate-800">Recursos da Aula</div>
              <div className="p-4 space-y-2">
                <Link
                  href="#"
                  className="flex items-center gap-2 rounded-lg p-2 hover:bg-slate-800/50 text-sm text-[#4ade80]"
                >
                  <ArrowRight className="h-4 w-4" />
                  <span>Documentação HTML - MDN Web Docs</span>
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-2 rounded-lg p-2 hover:bg-slate-800/50 text-sm text-[#4ade80]"
                >
                  <ArrowRight className="h-4 w-4" />
                  <span>Cheat Sheet - Tags HTML</span>
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-2 rounded-lg p-2 hover:bg-slate-800/50 text-sm text-[#4ade80]"
                >
                  <ArrowRight className="h-4 w-4" />
                  <span>Exercícios complementares</span>
                </Link>
              </div>
            </div>
            <div className="flex justify-between">
              <Button variant="outline" disabled className="border-slate-700 text-slate-500">
                <ArrowLeft className="mr-1 h-4 w-4" />
                Anterior
              </Button>
              <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">
                Próxima
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <footer className="w-full border-t border-slate-800 py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <Link href="/" className="flex items-center gap-2 font-mono">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
          </Link>
          <p className="text-center text-sm leading-loose text-slate-400 md:text-left">
            © 2025 Kodable. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/termos" className="text-sm text-slate-400 underline underline-offset-4 hover:text-slate-300">
              Termos
            </Link>
            <Link
              href="/privacidade"
              className="text-sm text-slate-400 underline underline-offset-4 hover:text-slate-300"
            >
              Privacidade
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
