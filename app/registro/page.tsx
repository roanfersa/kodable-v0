"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { GraduationCap, User } from "lucide-react"

import { AuthShell } from "@/components/auth-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/contexts/auth-context"
import type { UserRole } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [role, setRole] = useState<UserRole>("student")
  const [error, setError] = useState("")

  const set = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setError("")
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (form.name.trim().length < 2) return setError("Conte pra gente como você se chama.")
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Digite um e-mail válido.")
    if (form.password.length < 6) return setError("Use uma senha com pelo menos 6 caracteres.")
    register({ name: form.name.trim(), email: form.email.trim().toLowerCase(), role })
    router.push(role === "instructor" ? "/instructor/dashboard" : "/dashboard")
  }

  return (
    <AuthShell title="Crie sua conta" description="Leva 10 segundos. Os dados ficam só neste navegador (projeto de demonstração).">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Você quer…</legend>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { value: "student", label: "Aprender", icon: User },
                { value: "instructor", label: "Ensinar", icon: GraduationCap },
              ] as const
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRole(option.value)}
                aria-pressed={role === option.value}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors",
                  role === option.value ? "border-brand bg-brand/10 text-brand" : "border-slate-800 text-slate-300 hover:bg-slate-900",
                )}
              >
                <option.icon className="h-4 w-4" />
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="space-y-1.5">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" autoComplete="name" value={form.name} onChange={set("name")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Senha</Label>
          <Input id="password" type="password" autoComplete="new-password" value={form.password} onChange={set("password")} />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full">
          Criar conta
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        Já tem conta?{" "}
        <Link href="/login" className="text-brand hover:underline">
          Entrar
        </Link>
      </p>
    </AuthShell>
  )
}
