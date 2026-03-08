import { Routes, Route } from 'react-router-dom'
import { ROUTES } from './routes'
import { RequireAuth, RedirectIfAuth } from './guards'

import LandingPage from '../pages/LandingPage'
import SignInPage from '../pages/SignInPage'
import ForgotPasswordPlaceholderPage from '../pages/ForgotPasswordPlaceholderPage'
import StudentHomePage from '../pages/StudentHomePage'
import StudentSubjectPage from '../pages/StudentSubjectPage'
import TeacherHomePage from '../pages/TeacherHomePage'
import TeacherSubjectPage from '../pages/TeacherSubjectPage'

export function AppRouter() {
  return (
    <Routes>
      {/* Public */}
      <Route path={ROUTES.HOME} element={<LandingPage />} />
      <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPlaceholderPage />} />

      {/* Redirect to dashboard if already signed in */}
      <Route element={<RedirectIfAuth />}>
        <Route path={ROUTES.SIGN_IN} element={<SignInPage />} />
      </Route>

      {/* Student routes */}
      <Route element={<RequireAuth role="student" />}>
        <Route path={ROUTES.STUDENT_HOME} element={<StudentHomePage />} />
        <Route path={ROUTES.STUDENT_SUBJECT} element={<StudentSubjectPage />} />
      </Route>

      {/* Teacher routes */}
      <Route element={<RequireAuth role="teacher" />}>
        <Route path={ROUTES.TEACHER_HOME} element={<TeacherHomePage />} />
        <Route path={ROUTES.TEACHER_SUBJECT} element={<TeacherSubjectPage />} />
      </Route>
    </Routes>
  )
}
