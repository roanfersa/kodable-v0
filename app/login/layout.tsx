import type { ReactNode } from "react"

export default function LoginLayout({ children }: { children: ReactNode }) {
  // Ensure the layout takes up the full width
  return <div className="w-full">{children}</div>
}
