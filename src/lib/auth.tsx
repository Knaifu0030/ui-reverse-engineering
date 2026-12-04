import { createContext, useContext, useState, type ReactNode } from 'react'
import { load, remove, save } from './storage'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface AuthContextValue {
  user: User | null
  login: (email: string, password: string, name?: string) => Promise<void>
  logout: () => void
}

const KEY = 'auth:user'
const AuthContext = createContext<AuthContextValue | null>(null)

/**
 * Demo auth: any email with a password of 4+ characters succeeds (simulated latency).
 * The session is kept in localStorage.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => load<User | null>(KEY, null))

  const login = async (email: string, password: string, displayName?: string) => {
    await new Promise((r) => setTimeout(r, 500))
    if (!email || !password) throw new Error('Please enter your email and password.')
    if (password.length < 4) throw new Error('Incorrect email or password.')
    const fromEmail = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    const next: User = { id: 'u1', email, name: displayName || fromEmail }
    save(KEY, next)
    setUser(next)
  }

  const logout = () => {
    remove(KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
