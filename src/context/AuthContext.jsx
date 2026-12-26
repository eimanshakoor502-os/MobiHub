import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('mobihub_user', null))

  useEffect(() => {
    if (user) localStorage.setItem('mobihub_user', JSON.stringify(user))
    else localStorage.removeItem('mobihub_user')
  }, [user])

  const signup = ({ name, email, password }) => {
    const users = read('mobihub_users', [])
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists' }
    }
    users.push({ name, email, password })
    localStorage.setItem('mobihub_users', JSON.stringify(users))
    setUser({ name, email })
    return { ok: true }
  }

  const login = ({ email, password }) => {
    const users = read('mobihub_users', [])
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) return { ok: false, error: 'Invalid email or password' }
    setUser({ name: found.name, email: found.email })
    return { ok: true }
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)