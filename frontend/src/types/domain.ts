// ─── Enums ────────────────────────────────────────────────────────────────────

export type Role = 'student' | 'teacher'

export type ClassId = '8' | '9' | '10'

export type SubjectId = 'biology' | 'physics' | 'maths'

export type AssignmentStatus = 'pending' | 'overdue'

// ─── Core Entities ────────────────────────────────────────────────────────────

export interface User {
  id: string
  role: Role
  name: string
  email: string
  password: string // stored in mock only – never log
  dob: string // ISO date string
}

export interface StudentProfile {
  userId: string
  classId: ClassId
  subjectIds: SubjectId[]
}

/** Maps classId → subjectIds the teacher teaches in that class */
export type TeacherSubjectMap = Record<ClassId, SubjectId[]>

export interface TeacherProfile {
  userId: string
  subjectsByClass: Partial<TeacherSubjectMap>
}

export interface Class {
  id: ClassId
  label: string
}

export interface Subject {
  id: SubjectId
  label: string
}

export interface Assignment {
  id: string
  classId: ClassId
  subjectId: SubjectId
  teacherId: string
  title: string
  description: string
  dueDate: string // ISO date string
  publishedAt: string
  pdfFileName: string | null
}

export interface StudentSubmission {
  assignmentId: string
  studentId: string
  pdfFileName: string
  submittedAt: string
}

export interface Note {
  id: string
  classId: ClassId
  subjectId: SubjectId
  teacherId: string
  title: string
  content: string
  pdfFileName: string
  uploadedAt: string
}

// ─── Derived helpers ──────────────────────────────────────────────────────────

export function assignmentStatus(assignment: Assignment): AssignmentStatus {
  return new Date(assignment.dueDate) >= new Date() ? 'pending' : 'overdue'
}
