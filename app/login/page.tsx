"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Code, Mail, Lock, User, GraduationCap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simula um delay de autenticação
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const success = login(email, password)

    if (success) {
      // Determina para onde redirecionar baseado no tipo de usuário
      const isInstructor = email.includes("instrutor") || email.includes("instructor") || email.includes("professor")

      console.log("Login redirect - isInstructor:", isInstructor, "email:", email)

      if (isInstructor) {
        router.push("/instructor/dashboard")
      } else {
        router.push("/dashboard")
      }
    } else {
      setError("Email e senha são obrigatórios")
    }

    setIsLoading(false)
  }

  // Função para login rápido
  const quickLogin = async (userType: "student" | "instructor") => {
    const email = userType === "instructor" ? "instrutor@kodable.com" : "aluno@kodable.com"
    setEmail(email)
    setPassword("123456")

    // Executa o login automaticamente
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    const success = login(email, "123456")

    if (success) {
      if (userType === "instructor") {
        router.push("/instructor/dashboard")
      } else {
        router.push("/dashboard")
      }
    }

    setIsLoading(false)
  }

  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row">
      {/* Coluna esquerda - Formulário */}
      <div className="flex flex-1 items-center justify-center bg-[#121212] px-6 py-12 md:px-12 w-full">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <Link href="/" className="inline-flex items-center gap-2 font-mono text-2xl">
              <Code className="h-8 w-8 text-[#4ade80]" />
              <span>kodable</span>
            </Link>
            <h1 className="mt-6 text-3xl font-bold text-slate-200 md:text-4xl">Bem-vindo de volta</h1>
            <p className="mt-3 text-slate-400">Entre na sua conta para continuar sua jornada de aprendizado.</p>
          </div>

          {/* Botões de login rápido */}
          <div className="space-y-3">
            <p className="text-sm text-slate-400 text-center">Login rápido para demonstração:</p>
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="outline"
                disabled={isLoading}
                className="h-12 border-slate-700 text-slate-200 hover:bg-slate-800 flex flex-col gap-1"
                onClick={() => quickLogin("student")}
              >
                <User className="h-4 w-4" />
                <span className="text-xs">Aluno</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={isLoading}
                className="h-12 border-slate-700 text-slate-200 hover:bg-slate-800 flex flex-col gap-1"
                onClick={() => quickLogin("instructor")}
              >
                <GraduationCap className="h-4 w-4" />
                <span className="text-xs">Instrutor</span>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#121212] text-slate-400">ou entre com suas credenciais</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert className="border-red-800 bg-red-900/10">
                <AlertDescription className="text-red-400">{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-slate-300">
                  Email
                </Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-500" />
                  </div>
                  <Input
                    id="email"
                    type="email"
                    placeholder="aluno@kodable.com ou instrutor@kodable.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 bg-[#1a1a1a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80] rounded-lg w-full"
                    required
                  />
                </div>
                <div className="text-xs text-slate-500 space-y-1">
                  <p>
                    • <strong>aluno@kodable.com</strong> - Acesso como estudante
                  </p>
                  <p>
                    • <strong>instrutor@kodable.com</strong> - Acesso como professor
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-medium text-slate-300">
                    Senha
                  </Label>
                  <Link href="/esqueci-senha" className="text-sm text-[#4ade80] hover:underline">
                    Esqueceu a senha?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-500" />
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Qualquer senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-12 bg-[#1a1a1a] border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-[#4ade80] focus:ring-[#4ade80] rounded-lg w-full"
                    required
                  />
                </div>
                <p className="text-xs text-slate-500">Aceita qualquer senha para demonstração</p>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-[#4ade80] text-black hover:bg-[#4ade80]/90 rounded-lg text-base font-medium"
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#121212] text-slate-400">ou continue com</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                type="button"
                variant="outline"
                className="h-12 border-slate-800 text-slate-200 hover:bg-slate-800 rounded-lg"
              >
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                  <path d="M1 1h22v22H1z" fill="none" />
                </svg>
                Google
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-12 border-slate-800 text-slate-200 hover:bg-slate-800 rounded-lg"
              >
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <path
                    d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                    fill="#ffffff"
                  />
                </svg>
                GitHub
              </Button>
            </div>

            <div className="text-center text-sm">
              <span className="text-slate-400">Não tem uma conta?</span>{" "}
              <Link href="/registro" className="text-[#4ade80] hover:underline font-medium">
                Registre-se
              </Link>
            </div>
          </form>

          <div className="mt-6 text-center md:text-left">
            <Link href="/" className="inline-flex items-center text-sm text-slate-400 hover:text-[#4ade80]">
              <ArrowLeft className="mr-1 h-4 w-4" />
              Voltar para a página inicial
            </Link>
          </div>
        </div>
      </div>

      {/* Coluna direita - Imagem/Decoração */}
      <div className="hidden bg-gradient-to-br from-[#0f172a] to-[#1e293b] md:block md:flex-1 md:w-1/2">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
          {/* Elementos decorativos */}
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#4ade80]/10 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#4ade80]/20 blur-3xl"></div>

          {/* Conteúdo central */}
          <div className="z-10 max-w-md p-8 text-center">
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#4ade80]/10">
              <Code className="h-10 w-10 text-[#4ade80]" />
            </div>
            <h2 className="mb-4 text-3xl font-bold text-white">Aprenda programação de forma interativa</h2>
            <p className="mb-6 text-slate-300">
              Junte-se a milhares de estudantes e profissionais que estão desenvolvendo suas habilidades com a Kodable.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4ade80]/20">
                  <svg className="h-4 w-4 text-[#4ade80]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-slate-300">Mais de 50 cursos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4ade80]/20">
                  <svg className="h-4 w-4 text-[#4ade80]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-slate-300">Projetos práticos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4ade80]/20">
                  <svg className="h-4 w-4 text-[#4ade80]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-slate-300">Certificação reconhecida</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
