"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

// Definindo o tipo para o contexto
type AuthContextType = {
  isLoggedIn: boolean
  user: {
    name: string
    image: string
  } | null
  login: () => void
  logout: () => void
}

// Criando o contexto com um valor padrão
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Hook personalizado para usar o contexto
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider")
  }
  return context
}

// Provedor do contexto
export function AuthProvider({ children }: { children: ReactNode }) {
  // Estado de autenticação simulado
  // Em uma aplicação real, você verificaria tokens, cookies, etc.
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Dados simulados do usuário
  const [user, setUser] = useState<AuthContextType["user"]>(
    isLoggedIn
      ? {
          name: "João Silva",
          image: "/placeholder.svg?height=32&width=32",
        }
      : null,
  )

  // Funções para login e logout
  const login = () => {
    setIsLoggedIn(true)
    setUser({
      name: "João Silva",
      image: "/placeholder.svg?height=32&width=32",
    })
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUser(null)
  }

  return <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>{children}</AuthContext.Provider>
}
