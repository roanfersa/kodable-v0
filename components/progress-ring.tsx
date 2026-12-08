import { cn } from "@/lib/utils"

/** Anel de progresso (0–100) usado na sidebar e nos cards de curso. */
export function ProgressRing({ value, size = 18, className }: { value: number; size?: number; className?: string }) {
  const radius = 10
  const circumference = 2 * Math.PI * radius
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("shrink-0 -rotate-90", className)}
      role="img"
      aria-label={`${value}% concluído`}
    >
      <circle cx="12" cy="12" r={radius} fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-700" />
      <circle
        cx="12"
        cy="12"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - value / 100)}
        className="text-brand transition-[stroke-dashoffset]"
      />
    </svg>
  )
}
