import { cn } from "@/lib/utils"

/** Marca da Kodable: chaves de código + cursor piscando. */
export function Logo({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-lg font-semibold tracking-tight", className)}>
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand text-sm font-bold text-black">
        {"{"}
        <span className="animate-pulse">_</span>
        {"}"}
      </span>
      {!compact && (
        <span className="text-slate-100">
          kodable<span className="text-brand">.</span>
        </span>
      )}
    </span>
  )
}
