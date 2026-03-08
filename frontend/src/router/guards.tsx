import { Navigate, Outlet } from 'react-router-dom'
import { getCurrentUser } from '../state/sessionStore'
import { ROUTES } from './routes'
import type { Role } from '../types/domain'

export function RequireAuth({ role }: { role: Role }) {
  const user = getCurrentUser()
  if (!user) return <Navigate to={ROUTES.SIGN_IN} replace />
  if (user.role !== role) {
    return <Navigate to={user.role === 'student' ? ROUTES.STUDENT_HOME : ROUTES.TEACHER_HOME} replace />
  }
  return <Outlet />
}

export function RedirectIfAuth() {
  const user = getCurrentUser()
  if (user) {
    return <Navigate to={user.role === 'student' ? ROUTES.STUDENT_HOME : ROUTES.TEACHER_HOME} replace />
  }
  return <Outlet />
}
