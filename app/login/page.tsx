"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { GraduationCap, User } from "lucide-react"

import { AuthShell } from "@/components/auth-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DEMO_ACCOUNTS, useAuth } from "@/contexts/auth-context"
import type { User as Account, UserRole } from "@/lib/types"

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}

function homeFor(account: Account) {
  return account.role === "instructor" ? "/instructor/dashboard" : "/dashboard"
}

function LoginForm() {
  const router = useRouter()
  const params = useSearchParams()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const wantsInstructor = params.get("perfil") === "instrutor"
  const redirect = params.get("voltar")

  const finish = (account: Account) => {
    const safeRedirect = redirect?.startsWith("/") && !redirect.startsWith("//") ? redirect : null
    const canUseRedirect = safeRedirect && (account.role === "instructor" || !/^\/(instructor|gravador)/.test(safeRedirect))
    router.push(canUseRedirect ? safeRedirect : homeFor(account))
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Digite um e-mail válido.")
    if (password.length < 4) return setError("A senha precisa ter pelo menos 4 caracteres.")
    finish(login(email))
  }

  const demo = (role: UserRole) => finish(login(DEMO_ACCOUNTS[role].email))

  return (
    <AuthShell
      title={wantsInstructor ? "Área do instrutor" : "Bem-vindo de volta"}
      description={
        wantsInstructor
          ? "Entre com uma conta de instrutor para gravar e publicar aulas."
          : "Entre para continuar de onde parou."
      }
    >
      <div className="rounded-xl border border-brand/30 bg-brand/5 p-4">
        <p className="text-sm font-medium text-slate-100">Acesso rápido de demonstração</p>
        <p className="mt-1 text-xs text-slate-400">Este é um projeto de portfólio: as contas existem só neste navegador.</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button variant={wantsInstructor ? "outline" : "default"} onClick={() => demo("student")}>
            <User className="h-4 w-4" />
            Aluno
          </Button>
          <Button variant={wantsInstructor ? "default" : "outline"} onClick={() => demo("instructor")}>
            <GraduationCap className="h-4 w-4" />
            Instrutor
          </Button>
        </div>
      </div>

      <div className="my-6 flex items-center gap-3 text-xs text-slate-500">
        <span className="h-px flex-1 bg-slate-800" />
        ou entre com e-mail
        <span className="h-px flex-1 bg-slate-800" />
      </div>

      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError("")
            }}
            placeholder="voce@exemplo.com"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setError("")
            }}
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full">
          Entrar
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        Não tem conta?{" "}
        <Link href="/registro" className="text-brand hover:underline">
          Criar conta
        </Link>
      </p>
    </AuthShell>
  )
}
