import type { ReactNode } from "react"

export default function EditingLayout({ children }: { children: ReactNode }) {
  // Layout sem sidebar para a tela de edição
  return <div className="w-full">{children}</div>
}
