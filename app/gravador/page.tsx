"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Code, Download, Mic, Play, Pause, Save, Settings, Video } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"

export default function RecorderPage() {
  const [isRecording, setIsRecording] = useState(false)
  const [isPreviewing, setIsPreviewing] = useState(false)
  const [code, setCode] = useState(`<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exemplo</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 20px;
    }
    h1 {
      color: #333;
    }
  </style>
</head>
<body>
  <h1>Título da Página</h1>
  <p>Este é um exemplo para o screencast.</p>
</body>
</html>`)

  const handleStartRecording = () => {
    setIsRecording(true)
  }

  const handleStopRecording = () => {
    setIsRecording(false)
  }

  const handleStartPreview = () => {
    setIsPreviewing(true)
  }

  const handleStopPreview = () => {
    setIsPreviewing(false)
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#121212] text-slate-200">
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#121212]/95 backdrop-blur supports-[backdrop-filter]:bg-[#121212]/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" className="border-slate-700 text-slate-200 hover:bg-slate-800" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="mr-1 h-4 w-4" />
                Voltar ao Dashboard
              </Link>
            </Button>
            <h1 className="text-lg font-semibold">Gravador de Screencast Interativo</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="border-slate-700 text-slate-200 hover:bg-slate-800">
              <Settings className="mr-1 h-4 w-4" />
              Configurações
            </Button>
            <Button size="sm" className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">
              <Save className="mr-1 h-4 w-4" />
              Salvar Projeto
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 container py-6">
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="title" className="text-slate-300">
                  Título do Screencast
                </Label>
                <Input
                  id="title"
                  placeholder="Ex: Introdução ao HTML"
                  className="bg-[#1a1a1a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80]"
                />
              </div>
              <div>
                <Label htmlFor="course" className="text-slate-300">
                  Curso
                </Label>
                <Select>
                  <SelectTrigger
                    id="course"
                    className="bg-[#1a1a1a] border-slate-800 text-slate-200 focus:border-[#4ade80] focus:ring-[#4ade80]"
                  >
                    <SelectValue placeholder="Selecione um curso" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a1a] border-slate-800 text-slate-200">
                    <SelectItem value="frontend">Desenvolvimento Web Frontend</SelectItem>
                    <SelectItem value="backend">Backend com Node.js</SelectItem>
                    <SelectItem value="react">React Avançado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="description" className="text-slate-300">
                Descrição
              </Label>
              <Textarea
                id="description"
                placeholder="Descreva o conteúdo deste screencast"
                className="min-h-[100px] bg-[#1a1a1a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80]"
              />
            </div>
            <div className="rounded-lg border border-slate-800 overflow-hidden">
              <div className="bg-[#1a1a1a] p-4 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Button
                    variant={isRecording ? "destructive" : "default"}
                    onClick={isRecording ? handleStopRecording : handleStartRecording}
                    className={isRecording ? "" : "bg-[#4ade80] text-black hover:bg-[#4ade80]/90"}
                  >
                    {isRecording ? (
                      <>
                        <Pause className="mr-1 h-4 w-4" />
                        Parar Gravação
                      </>
                    ) : (
                      <>
                        <Mic className="mr-1 h-4 w-4" />
                        Iniciar Gravação
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={isPreviewing ? handleStopPreview : handleStartPreview}
                    className="border-slate-700 text-slate-200 hover:bg-slate-800"
                  >
                    {isPreviewing ? (
                      <>
                        <Pause className="mr-1 h-4 w-4" />
                        Parar Pré-visualização
                      </>
                    ) : (
                      <>
                        <Play className="mr-1 h-4 w-4" />
                        Pré-visualizar
                      </>
                    )}
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-400">
                    {isRecording ? "Gravando: 00:02:45" : "Pronto para gravar"}
                  </span>
                  {isRecording && <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>}
                </div>
              </div>
              <div className="aspect-video bg-[#0a0a0a] relative">
                {isPreviewing ? (
                  <img
                    src="/professor-explicando-html.png"
                    alt="Pré-visualização do screencast"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-2">
                      <Video className="h-12 w-12 mx-auto text-slate-700" />
                      <p className="text-slate-500">
                        {isRecording ? "Gravando tela e áudio..." : "Clique em 'Iniciar Gravação' para começar"}
                      </p>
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
                <TabsTrigger
                  value="challenges"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#4ade80] data-[state=active]:text-[#4ade80] bg-transparent"
                >
                  Desafios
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
              <TabsContent value="challenges" className="border border-slate-800 rounded-md mt-2 p-4 bg-[#1a1a1a]">
                <div className="space-y-4">
                  <div>
                    <Label className="text-slate-300">Adicionar Desafio</Label>
                    <div className="grid gap-4 mt-2">
                      <div>
                        <Label htmlFor="challenge-title" className="text-sm text-slate-400">
                          Título do Desafio
                        </Label>
                        <Input
                          id="challenge-title"
                          placeholder="Ex: Adicionar um parágrafo"
                          className="bg-[#0a0a0a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="challenge-description" className="text-sm text-slate-400">
                          Descrição
                        </Label>
                        <Textarea
                          id="challenge-description"
                          placeholder="Descreva o que o aluno deve fazer"
                          className="min-h-[100px] bg-[#0a0a0a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="challenge-time" className="text-sm text-slate-400">
                          Tempo no Vídeo (segundos)
                        </Label>
                        <Input
                          id="challenge-time"
                          type="number"
                          placeholder="Ex: 120"
                          className="bg-[#0a0a0a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80]"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="auto-pause" />
                        <Label htmlFor="auto-pause" className="text-sm text-slate-400">
                          Pausar automaticamente o vídeo neste ponto
                        </Label>
                      </div>
                      <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">Adicionar Desafio</Button>
                    </div>
                  </div>
                  <Separator className="bg-slate-800" />
                  <div>
                    <Label className="text-slate-300">Desafios Adicionados</Label>
                    <div className="space-y-2 mt-2">
                      <div className="rounded-lg border border-slate-800 p-3">
                        <div className="flex items-center justify-between">
                          <div className="font-medium">Adicionar um parágrafo com classe</div>
                          <span className="text-sm text-slate-400">00:01:30</span>
                        </div>
                        <p className="text-sm text-slate-400 mt-1">
                          Adicione um parágrafo com a classe "destaque" e o texto "Este é um parágrafo destacado" ao
                          HTML.
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-800 p-3">
                        <div className="flex items-center justify-between">
                          <div className="font-medium">Estilizar o parágrafo</div>
                          <span className="text-sm text-slate-400">00:02:15</span>
                        </div>
                        <p className="text-sm text-slate-400 mt-1">
                          Adicione um estilo CSS para a classe "destaque" com cor de fundo e borda.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
          <div className="space-y-6">
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="p-4 font-medium border-b border-slate-800">Opções de Gravação</div>
              <div className="p-4 space-y-4">
                <div>
                  <Label htmlFor="capture-area" className="text-slate-300">
                    Área de Captura
                  </Label>
                  <Select>
                    <SelectTrigger
                      id="capture-area"
                      className="bg-[#0a0a0a] border-slate-800 text-slate-200 focus:border-[#4ade80] focus:ring-[#4ade80]"
                    >
                      <SelectValue placeholder="Selecione a área" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a1a1a] border-slate-800 text-slate-200">
                      <SelectItem value="screen">Tela Inteira</SelectItem>
                      <SelectItem value="window">Janela Específica</SelectItem>
                      <SelectItem value="area">Área Selecionada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="audio-source" className="text-slate-300">
                    Fonte de Áudio
                  </Label>
                  <Select>
                    <SelectTrigger
                      id="audio-source"
                      className="bg-[#0a0a0a] border-slate-800 text-slate-200 focus:border-[#4ade80] focus:ring-[#4ade80]"
                    >
                      <SelectValue placeholder="Selecione a fonte" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a1a1a] border-slate-800 text-slate-200">
                      <SelectItem value="mic">Microfone</SelectItem>
                      <SelectItem value="system">Áudio do Sistema</SelectItem>
                      <SelectItem value="both">Ambos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="quality" className="text-slate-300">
                    Qualidade de Vídeo
                  </Label>
                  <Select>
                    <SelectTrigger
                      id="quality"
                      className="bg-[#0a0a0a] border-slate-800 text-slate-200 focus:border-[#4ade80] focus:ring-[#4ade80]"
                    >
                      <SelectValue placeholder="Selecione a qualidade" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a1a1a] border-slate-800 text-slate-200">
                      <SelectItem value="low">Baixa (720p)</SelectItem>
                      <SelectItem value="medium">Média (1080p)</SelectItem>
                      <SelectItem value="high">Alta (1440p)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="cursor" defaultChecked />
                  <Label htmlFor="cursor" className="text-slate-300">
                    Mostrar cursor
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="clicks" defaultChecked />
                  <Label htmlFor="clicks" className="text-slate-300">
                    Destacar cliques
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="keystrokes" defaultChecked />
                  <Label htmlFor="keystrokes" className="text-slate-300">
                    Mostrar teclas pressionadas
                  </Label>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#1a1a1a] overflow-hidden">
              <div className="p-4 font-medium border-b border-slate-800">Anotações</div>
              <div className="p-4">
                <Textarea
                  placeholder="Adicione notas para você mesmo durante a gravação..."
                  className="min-h-[150px] bg-[#0a0a0a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80]"
                />
              </div>
            </div>
            <Button className="w-full bg-[#4ade80] text-black hover:bg-[#4ade80]/90" size="lg" asChild>
              <Link href="/gravador/recording">
                <Video className="mr-2 h-4 w-4" />
                Iniciar Gravação
              </Link>
            </Button>
            <div className="flex justify-between">
              <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800">
                <Download className="mr-1 h-4 w-4" />
                Exportar
              </Button>
              <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90">
                <Save className="mr-1 h-4 w-4" />
                Salvar e Publicar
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
