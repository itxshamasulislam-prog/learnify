
import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

function RequireRole({ allowedRoles, children }) {
  const { user, isAuthLoading } = useAuth()

  if (isAuthLoading) {
    return null
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (!allowedRoles.includes(user.role)) {
    const fallbackPaths = {
      student: '/student/dashboard',
      instructor: '/instructor/dashboard',
      admin: '/admin/dashboard',
    }

    return (
      <Navigate
        to={fallbackPaths[user.role] || '/'}
        replace
      />
    )
  }

  return children
}

export default RequireRole
