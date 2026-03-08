import type {
  Class,
  Subject,
  User,
  StudentProfile,
  TeacherProfile,
  Assignment,
  Note,
  StudentSubmission,
  ClassId,
  SubjectId,
} from '../types/domain'

// ─── Reference Data ────────────────────────────────────────────────────────────

export const CLASSES: Class[] = [
  { id: '8', label: 'Class 8' },
  { id: '9', label: 'Class 9' },
  { id: '10', label: 'Class 10' },
]

export const SUBJECTS: Subject[] = [
  { id: 'biology', label: 'Biology' },
  { id: 'physics', label: 'Physics' },
  { id: 'maths', label: 'Maths' },
]

export const CLASS_IDS: ClassId[] = ['8', '9', '10']
export const SUBJECT_IDS: SubjectId[] = ['biology', 'physics', 'maths']

/** Label lookup maps – use these for display in pages and components */
export const CLASSES_MAP: Record<ClassId, string> = { '8': 'Class 8', '9': 'Class 9', '10': 'Class 10' }
export const SUBJECTS_MAP: Record<SubjectId, string> = { biology: 'Biology', physics: 'Physics', maths: 'Maths' }

// ─── Mock Users ────────────────────────────────────────────────────────────────

export const MOCK_USERS: User[] = [
  {
    id: 'student-1',
    role: 'student',
    name: 'Aryan Sharma',
    email: 'aryan@tutor.in',
    password: 'Password@1',
    dob: '2010-04-15',
  },
  {
    id: 'student-2',
    role: 'student',
    name: 'Priya Mehta',
    email: 'priya@tutor.in',
    password: 'Password@1',
    dob: '2011-07-22',
  },
  {
    id: 'teacher-1',
    role: 'teacher',
    name: 'Dr. Neha Kapoor',
    email: 'neha@tutor.in',
    password: 'Password@1',
    dob: '1985-03-10',
  },
  {
    id: 'teacher-2',
    role: 'teacher',
    name: 'Mr. Rohit Verma',
    email: 'rohit@tutor.in',
    password: 'Password@1',
    dob: '1980-11-05',
  },
]

// ─── Student Profiles ─────────────────────────────────────────────────────────

export const MOCK_STUDENT_PROFILES: StudentProfile[] = [
  {
    userId: 'student-1',
    classId: '9',
    subjectIds: ['maths', 'physics'],
  },
  {
    userId: 'student-2',
    classId: '10',
    subjectIds: ['biology', 'maths'],
  },
]

// ─── Teacher Profiles ─────────────────────────────────────────────────────────

export const MOCK_TEACHER_PROFILES: TeacherProfile[] = [
  {
    userId: 'teacher-1',
    subjectsByClass: {
      '9': ['maths', 'physics'],
      '10': ['maths'],
    },
  },
  {
    userId: 'teacher-2',
    subjectsByClass: {
      '8': ['biology'],
      '9': ['biology'],
      '10': ['biology', 'physics'],
    },
  },
]

// ─── Assignments (2 per subject per class – 1 present + 1 past) ───────────────

const FUTURE_DATE = '2026-05-01'
const PAST_DATE = '2026-01-15'

function makeAssignments(): Assignment[] {
  const assignments: Assignment[] = []
  let idx = 1

  for (const classId of CLASS_IDS) {
    for (const subjectId of SUBJECT_IDS) {
      const teacherId = subjectId === 'biology' ? 'teacher-2' : 'teacher-1'

      assignments.push({
        id: `asgn-${classId}-${subjectId}-present`,
        classId,
        subjectId,
        teacherId,
        title: `Chapter ${idx} – Present Assignment`,
        description: `Complete exercises 1–10 from Chapter ${idx} of your textbook and submit as a PDF.`,
        dueDate: FUTURE_DATE,
        publishedAt: '2026-02-01',
        pdfFileName: null,
      })

      assignments.push({
        id: `asgn-${classId}-${subjectId}-past`,
        classId,
        subjectId,
        teacherId,
        title: `Chapter ${idx} – Past Assignment`,
        description: `Review the solved problems from Chapter ${idx} to understand the methodology used.`,
        dueDate: PAST_DATE,
        publishedAt: '2025-12-01',
        pdfFileName: null,
      })

      idx++
    }
  }

  return assignments
}

export const MOCK_ASSIGNMENTS: Assignment[] = makeAssignments()

// ─── Notes (1 for Maths + 1 for Biology per class, no note for Physics) ───────

function makeNotes(): Note[] {
  const notes: Note[] = []
  const notedSubjects: SubjectId[] = ['maths', 'biology']

  for (const classId of CLASS_IDS) {
    for (const subjectId of notedSubjects) {
      const teacherId = subjectId === 'biology' ? 'teacher-2' : 'teacher-1'
      const subjectLabel = subjectId === 'maths' ? 'Maths' : 'Biology'

      notes.push({
        id: `note-${classId}-${subjectId}`,
        classId,
        subjectId,
        teacherId,
        title: `${subjectLabel} – Quick Reference Notes`,
        content: `Key formulas, definitions, and example problems for Class ${classId} ${subjectLabel}. Review before your next assignment.`,
        pdfFileName: `${subjectId}_class${classId}_notes.pdf`,
        uploadedAt: '2026-01-20',
      })
    }
  }

  return notes
}

export const MOCK_NOTES: Note[] = makeNotes()

// ─── Initial Submissions (empty) ──────────────────────────────────────────────

export const INITIAL_SUBMISSIONS: StudentSubmission[] = []
