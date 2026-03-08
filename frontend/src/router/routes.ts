export const ROUTES = {
  HOME: '/',
  SIGN_IN: '/sign-in',
  FORGOT_PASSWORD: '/forgot-password',
  STUDENT_HOME: '/student',
  STUDENT_SUBJECT: '/student/subject/:subjectId',
  TEACHER_HOME: '/teacher',
  TEACHER_SUBJECT: '/teacher/subject/:classId/:subjectId',
} as const

export function studentSubjectPath(subjectId: string) {
  return `/student/subject/${subjectId}`
}

export function teacherSubjectPath(classId: string, subjectId: string) {
  return `/teacher/subject/${classId}/${subjectId}`
}
