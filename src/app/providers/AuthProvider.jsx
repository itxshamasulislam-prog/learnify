import { createContext, useEffect, useState } from 'react'
import authService from '../../features/auth/services/authService'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthLoading, setIsAuthLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const initializeAuth = async () => {
      try {
        const currentUser = await authService.getCurrentUser()
        if (isMounted) setUser(currentUser)
      } catch {
        if (isMounted) setUser(null)
      } finally {
        if (isMounted) setIsAuthLoading(false)
      }
    }

    initializeAuth()

    const { data } = authService.onAuthStateChange
      ? authService.onAuthStateChange(async (_event, session) => {
          if (!isMounted) return

          if (session?.user) {
            try {
              setUser(await authService.getProfile(session.user))
            } catch {
              setUser(null)
            }
          } else {
            setUser(null)
          }
        })
      : { data: null }

    return () => {
      isMounted = false
      data?.subscription?.unsubscribe()
    }
  }, [])

  const login = async (credentials) => {
    const loggedInUser = await authService.login(credentials)
    setUser(loggedInUser)
    return loggedInUser
  }

  const register = async (userData) => {
    return authService.register(userData)
  }

  const verifyEmail = async (email) => {
    return authService.verifyEmail(email)
  }

  const sendPasswordReset = async (email) => {
    return authService.sendPasswordReset(email)
  }

  const resetPassword = async (passwordData) => {
    return authService.resetPassword(passwordData)
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isAuthLoading,
    login,
    register,
    verifyEmail,
    sendPasswordReset,
    resetPassword,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
