import React, { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'
import { toast } from 'react-toastify'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('campus_token'))
  const [loading, setLoading] = useState(true)

  // Load user on mount if token exists
  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('campus_token')
      const savedUser = localStorage.getItem('campus_user')

      if (savedToken && savedUser) {
        setToken(savedToken)
        setUser(JSON.parse(savedUser))
        api.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`
      }
      setLoading(false)
    }
    initAuth()
  }, [])

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password })
      const { token: newToken, user: userData } = res.data

      localStorage.setItem('campus_token', newToken)
      localStorage.setItem('campus_user', JSON.stringify(userData))
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`

      setToken(newToken)
      setUser(userData)
      toast.success(`Welcome back, ${userData.name}! 🎓`)
      return { success: true }
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed'
      toast.error(msg)
      return { success: false, message: msg }
    }
  }

  const register = async (userData) => {
    try {
      const res = await api.post('/auth/register', userData)
      const { token: newToken, user: newUser } = res.data

      localStorage.setItem('campus_token', newToken)
      localStorage.setItem('campus_user', JSON.stringify(newUser))
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`

      setToken(newToken)
      setUser(newUser)
      toast.success('Registration successful! Welcome to AI Smart Campus! 🚀')
      return { success: true }
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed'
      toast.error(msg)
      return { success: false, message: msg }
    }
  }

  const logout = () => {
    localStorage.removeItem('campus_token')
    localStorage.removeItem('campus_user')
    delete api.defaults.headers.common['Authorization']
    setToken(null)
    setUser(null)
    toast.info('Logged out successfully')
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
