
import { useState } from 'react'
import authService from '../services/authService'

function useAuth() {
  const [user, setUser] = useState(() => authService.getCurrentUser())

  const login = async (credentials) => {
    const loggedInUser = await authService.login(credentials)
    setUser(loggedInUser)
    return loggedInUser
  }

  const register = async (userData) => {
    return authService.register(userData)
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  return {
    user,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  }
}

export default useAuth
