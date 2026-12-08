import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-sm text-brand">404 · página não encontrada</p>
      <h1 className="text-3xl font-bold text-slate-50">Esse caminho não existe (ainda)</h1>
      <p className="max-w-md text-slate-400">Que tal escolher uma aula e escrever um pouco de código?</p>
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/cursos">Ver cursos</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Início</Link>
        </Button>
      </div>
    </div>
  )
}
