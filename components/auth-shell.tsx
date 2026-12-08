import type { ReactNode } from "react"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

import { Logo } from "@/components/brand/logo"

const points = [
  "Aulas que são o próprio editor de código",
  "Pause, edite e execute sem sair da aula",
  "Desafios com verificação automática",
  "Estúdio para instrutores gravarem e editarem",
]

/** Layout das telas de login e cadastro: formulário à esquerda, pitch à direita. */
export function AuthShell({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/" aria-label="Página inicial">
          <Logo />
        </Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-50">{title}</h1>
          <p className="mt-2 text-slate-400">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden border-l border-slate-800 bg-[#0d0d0d] lg:flex lg:items-center lg:justify-center">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
        <div className="relative max-w-md px-10">
          <p className="font-mono text-sm text-brand">{"// aprender = fazer"}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-50">
            A melhor forma de aprender a programar é programando.
          </h2>
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
