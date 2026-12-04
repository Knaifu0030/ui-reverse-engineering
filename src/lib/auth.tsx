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
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const KEY = 'auth:user'
const AuthContext = createContext<AuthContextValue | null>(null)

/**
 * Mock auth: any non-empty email/password succeeds (simulated latency).
 * Adjust validation messages to match the reference site's login screen.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => load<User | null>(KEY, null))

  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 500))
    if (!email || !password) throw new Error('Please enter your email and password.')
    if (password.length < 4) throw new Error('Invalid credentials.')
    const name = email.split('@')[0].replace(/[._-]/g, ' ')
    const next: User = { id: 'u1', email, name: name.replace(/\b\w/g, (c) => c.toUpperCase()) }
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
