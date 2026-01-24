import { useAuthStore } from '@/stores/authStore'
import { UserRole } from '@/types'
import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

interface RequireRoleProps {
  children: ReactNode
  roles: UserRole[]
  redirectTo?: string
}

const RequireRole = ({
  children,
  roles,
  redirectTo = '/login',
}: RequireRoleProps) => {
  const { user, isAuthenticated } = useAuthStore()

  if (!isAuthenticated || !user) {
    return <Navigate to={redirectTo} replace />
  }

  if (!roles.includes(user.role)) {
    // Redirect to appropriate dashboard based on role
    switch (user.role) {
      case 'ROLE_STUDENT':
        return <Navigate to="/dashboard/student" replace />
      case 'ROLE_COMPANY':
        return <Navigate to="/dashboard/company" replace />
      case 'ROLE_ADMIN':
        return <Navigate to="/dashboard/admin" replace />
      default:
        return <Navigate to="/" replace />
    }
  }

  return <>{children}</>
}

export default RequireRole
