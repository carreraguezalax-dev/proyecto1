import { createContext, useContext, useMemo, useState } from 'react'
import api from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail') || '')

  const login = async ({ email, password }) => {
    const form = new URLSearchParams()
    form.append('username', email)
    form.append('password', password)

    const response = await api.post('/api/auth/login', form, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    })

    localStorage.setItem('token', response.data.access_token)
    localStorage.setItem('userEmail', email)
    setToken(response.data.access_token)
    setUserEmail(email)
    return response.data
  }

  const register = async ({ email, password }) => {
    const response = await api.post('/api/auth/register', { email, password })
    return response.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    setToken(null)
    setUserEmail('')
  }

  const value = useMemo(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      userEmail,
      login,
      register,
      logout,
    }),
    [token, userEmail],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
