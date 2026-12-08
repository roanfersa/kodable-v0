"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

import { setProgressOwner } from "@/lib/storage/progress"
import type { User, UserRole } from "@/lib/types"

/**
 * Autenticação de demonstração. A Kodable não tem backend: contas ficam no
 * localStorage e nenhuma senha é guardada. Serve para alternar entre a visão
 * de aluno e de instrutor e separar o progresso de cada conta.
 */

type AuthContextType = {
  /** false até lermos a sessão salva (evita piscar a tela de login). */
  ready: boolean
  user: User | null
  login: (email: string, role?: UserRole) => User
  register: (user: User) => User
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const SESSION_KEY = "kodable:session"
const ACCOUNTS_KEY = "kodable:accounts"

export const DEMO_ACCOUNTS: Record<UserRole, User> = {
  student: { name: "João Silva", email: "aluno@kodable.dev", role: "student" },
  instructor: { name: "Rafael Mendes", email: "instrutor@kodable.dev", role: "instructor" },
}

function readAccounts(): Record<string, User> {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? "{}")
  } catch {
    return {}
  }
}

function nameFromEmail(email: string) {
  const local = email.split("@")[0].replace(/[._-]+/g, " ")
  return local.replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let saved: User | null = null
    try {
      saved = JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null")
    } catch {
      saved = null
    }
    setProgressOwner(saved?.email ?? null)
    // Leitura do localStorage só pode acontecer no cliente, depois da hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUser(saved)
    setReady(true)
  }, [])

  const startSession = useCallback((next: User) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(next))
    setProgressOwner(next.email)
    setUser(next)
    return next
  }, [])

  const register = useCallback(
    (account: User) => {
      const accounts = readAccounts()
      accounts[account.email.toLowerCase()] = account
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
      return startSession(account)
    },
    [startSession],
  )

  const login = useCallback(
    (email: string, role?: UserRole) => {
      const normalized = email.trim().toLowerCase()
      const demo = Object.values(DEMO_ACCOUNTS).find((account) => account.email === normalized)
      const existing = demo ?? readAccounts()[normalized]
      const account: User = existing ?? {
        name: nameFromEmail(normalized),
        email: normalized,
        role: role ?? (/(instrutor|instructor|professor)/.test(normalized) ? "instructor" : "student"),
      }
      return startSession(account)
    },
    [startSession],
  )

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setProgressOwner(null)
    setUser(null)
  }, [])

  const value = useMemo(() => ({ ready, user, login, register, logout }), [ready, user, login, register, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth deve ser usado dentro de um AuthProvider")
  return context
}
