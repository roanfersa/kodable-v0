import type { ReactNode } from "react"

export default function RecordingLayout({ children }: { children: ReactNode }) {
  // Layout sem sidebar para a tela de gravação
  return <div className="w-full">{children}</div>
}
