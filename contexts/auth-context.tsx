"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

// Definindo o tipo para o usuário
type UserType = "student" | "instructor"

type User = {
  name: string
  email: string
  image: string
  type: UserType
}

// Definindo o tipo para o contexto
type AuthContextType = {
  isLoggedIn: boolean
  user: User | null
  userType: UserType | null
  login: (email: string, password: string) => boolean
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

// Função para determinar o tipo de usuário baseado no email
function getUserTypeFromEmail(email: string): UserType {
  if (email.includes("instrutor") || email.includes("instructor") || email.includes("professor")) {
    return "instructor"
  }
  return "student"
}

// Função para obter dados do usuário baseado no email e tipo
function getUserData(email: string, userType: UserType): User {
  if (userType === "instructor") {
    return {
      name: "Prof. Rafael Mendes",
      email: email,
      image: "/placeholder.svg?height=32&width=32",
      type: "instructor",
    }
  } else {
    return {
      name: "João Silva",
      email: email,
      image: "/placeholder.svg?height=32&width=32",
      type: "student",
    }
  }
}

// Provedor do contexto
export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [userType, setUserType] = useState<UserType | null>(null)

  // Carregar dados do localStorage na inicialização
  useEffect(() => {
    const savedUser = localStorage.getItem("kodable_user")
    const savedUserType = localStorage.getItem("kodable_userType")
    const savedIsLoggedIn = localStorage.getItem("kodable_isLoggedIn")

    if (savedUser && savedUserType && savedIsLoggedIn === "true") {
      setUser(JSON.parse(savedUser))
      setUserType(savedUserType as UserType)
      setIsLoggedIn(true)
    }
  }, [])

  // Função de login que aceita email e senha
  const login = (email: string, password: string): boolean => {
    // Validação simples - aceita qualquer senha não vazia
    if (!email || !password) {
      return false
    }

    // Determina o tipo de usuário baseado no email
    const detectedUserType = getUserTypeFromEmail(email)

    // Obtém os dados do usuário
    const userData = getUserData(email, detectedUserType)

    // Atualiza o estado
    setIsLoggedIn(true)
    setUserType(detectedUserType)
    setUser(userData)

    // Salva no localStorage para persistir entre reloads
    localStorage.setItem("kodable_user", JSON.stringify(userData))
    localStorage.setItem("kodable_userType", detectedUserType)
    localStorage.setItem("kodable_isLoggedIn", "true")

    console.log("Login successful - userType:", detectedUserType, "userData:", userData)

    return true
  }

  // Função de logout
  const logout = () => {
    setIsLoggedIn(false)
    setUser(null)
    setUserType(null)

    // Remove do localStorage
    localStorage.removeItem("kodable_user")
    localStorage.removeItem("kodable_userType")
    localStorage.removeItem("kodable_isLoggedIn")
  }

  return <AuthContext.Provider value={{ isLoggedIn, user, userType, login, logout }}>{children}</AuthContext.Provider>
}
