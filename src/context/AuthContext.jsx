import React, { createContext, useContext, useState, useEffect } from 'react'
import authService from '../services/authService'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    
    if (storedToken && storedUser) {
      setToken(storedToken)
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error('Failed to parse stored user:', e)
        localStorage.removeItem('user')
      }
    }
    
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    setError(null)
    try {
      const response = await authService.login(email, password)
      const { token: newToken, user: newUser } = response

      localStorage.setItem('token', newToken)
      localStorage.setItem('user', JSON.stringify(newUser))

      setToken(newToken)
      setUser(newUser)

      return newUser
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed'
      setError(errorMessage)
      throw err
    }
  }

  const changePassword = async (currentPassword, newPassword) => {
    try {
      await authService.changePassword(currentPassword, newPassword)
      // Mark as password changed
      const updatedUser = { ...user, isFirstLogin: false }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setUser(updatedUser)
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Password change failed'
      setError(errorMessage)
      throw err
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    setToken(null)
    setError(null)
  }

  const value = {
    user,
    token,
    loading,
    error,
    login,
    logout,
    changePassword,
    isAuthenticated: !!token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
