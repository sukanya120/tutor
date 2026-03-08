import type { User, StudentProfile, TeacherProfile, StudentSubmission } from '../types/domain'
import {
  MOCK_USERS,
  MOCK_STUDENT_PROFILES,
  MOCK_TEACHER_PROFILES,
  INITIAL_SUBMISSIONS,
} from '../data/mockData'

const CURRENT_USER_KEY = 'tutor_current_user'
const USERS_KEY = 'tutor_users'
const STUDENT_PROFILES_KEY = 'tutor_student_profiles'
const TEACHER_PROFILES_KEY = 'tutor_teacher_profiles'
const SUBMISSIONS_KEY = 'tutor_submissions'

// ─── Initialise store with mock data if not already seeded ────────────────────

function initStore() {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(MOCK_USERS))
  }
  if (!localStorage.getItem(STUDENT_PROFILES_KEY)) {
    localStorage.setItem(STUDENT_PROFILES_KEY, JSON.stringify(MOCK_STUDENT_PROFILES))
  }
  if (!localStorage.getItem(TEACHER_PROFILES_KEY)) {
    localStorage.setItem(TEACHER_PROFILES_KEY, JSON.stringify(MOCK_TEACHER_PROFILES))
  }
  if (!localStorage.getItem(SUBMISSIONS_KEY)) {
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(INITIAL_SUBMISSIONS))
  }
}

initStore()

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getUsers(): User[] {
  return JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]')
}

function setUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function getStudentProfiles(): StudentProfile[] {
  return JSON.parse(localStorage.getItem(STUDENT_PROFILES_KEY) ?? '[]')
}

function setStudentProfiles(profiles: StudentProfile[]) {
  localStorage.setItem(STUDENT_PROFILES_KEY, JSON.stringify(profiles))
}

function getTeacherProfiles(): TeacherProfile[] {
  return JSON.parse(localStorage.getItem(TEACHER_PROFILES_KEY) ?? '[]')
}

function setTeacherProfiles(profiles: TeacherProfile[]) {
  localStorage.setItem(TEACHER_PROFILES_KEY, JSON.stringify(profiles))
}

function getSubmissions(): StudentSubmission[] {
  return JSON.parse(localStorage.getItem(SUBMISSIONS_KEY) ?? '[]')
}

function setSubmissions(submissions: StudentSubmission[]) {
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions))
}

// ─── Session ──────────────────────────────────────────────────────────────────

export function getCurrentUser(): User | null {
  const raw = localStorage.getItem(CURRENT_USER_KEY)
  return raw ? (JSON.parse(raw) as User) : null
}

export function signIn(email: string, password: string): User | null {
  const users = getUsers()
  const user = users.find((u) => u.email === email && u.password === password)
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
    return user
  }
  return null
}

export function signOut() {
  localStorage.removeItem(CURRENT_USER_KEY)
}

// ─── Registration ─────────────────────────────────────────────────────────────

export function emailExists(email: string): boolean {
  return getUsers().some((u) => u.email === email)
}

export function registerStudent(
  user: Omit<User, 'id'>,
  profile: Omit<StudentProfile, 'userId'>
): User {
  const users = getUsers()
  const newUser: User = { ...user, id: `user-${Date.now()}`, role: 'student' }
  setUsers([...users, newUser])
  const profiles = getStudentProfiles()
  setStudentProfiles([...profiles, { ...profile, userId: newUser.id }])
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser))
  return newUser
}

export function registerTeacher(
  user: Omit<User, 'id'>,
  profile: Omit<TeacherProfile, 'userId'>
): User {
  const users = getUsers()
  const newUser: User = { ...user, id: `user-${Date.now()}`, role: 'teacher' }
  setUsers([...users, newUser])
  const profiles = getTeacherProfiles()
  setTeacherProfiles([...profiles, { ...profile, userId: newUser.id }])
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser))
  return newUser
}

// ─── Profile lookups ──────────────────────────────────────────────────────────

export function getStudentProfile(userId: string): StudentProfile | null {
  return getStudentProfiles().find((p) => p.userId === userId) ?? null
}

export function getTeacherProfile(userId: string): TeacherProfile | null {
  return getTeacherProfiles().find((p) => p.userId === userId) ?? null
}

// ─── Submissions ──────────────────────────────────────────────────────────────

export function getSubmissionForAssignment(
  assignmentId: string,
  studentId: string
): StudentSubmission | null {
  return (
    getSubmissions().find(
      (s) => s.assignmentId === assignmentId && s.studentId === studentId
    ) ?? null
  )
}

export function hasSubmitted(assignmentId: string, studentId: string): boolean {
  return getSubmissionForAssignment(assignmentId, studentId) !== null
}

export function submitAssignment(
  assignmentId: string,
  studentId: string,
  pdfFileName: string
): boolean {
  if (hasSubmitted(assignmentId, studentId)) return false
  const submissions = getSubmissions()
  setSubmissions([
    ...submissions,
    { assignmentId, studentId, pdfFileName, submittedAt: new Date().toISOString() },
  ])
  return true
}

export function getSubmissionsForAssignment(assignmentId: string): StudentSubmission[] {
  return getSubmissions().filter((s) => s.assignmentId === assignmentId)
}

export function getStudentSubmissions(studentId: string): StudentSubmission[] {
  return getSubmissions().filter((s) => s.studentId === studentId)
}
