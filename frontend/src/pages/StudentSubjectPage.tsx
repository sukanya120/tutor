import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box, Container, Typography, Tabs, Tab, Paper, Stack,
  IconButton, Tooltip,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import PendingAssignmentsList from '../components/student/PendingAssignmentsList'
import NotesSection from '../components/student/NotesSection'
import SubmissionUpload from '../components/student/SubmissionUpload'
import { getCurrentUser, getStudentProfile, getStudentSubmissions } from '../state/sessionStore'
import { SUBJECTS_MAP, MOCK_ASSIGNMENTS, MOCK_NOTES, MOCK_STUDENT_PROFILES } from '../data/mockData'
import { ROUTES } from '../router/routes'
import type { Assignment, SubjectId } from '../types/domain'

export default function StudentSubjectPage() {
  const { subjectId } = useParams<{ subjectId: string }>()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const [uploadTarget, setUploadTarget] = useState<Assignment | null>(null)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const user = getCurrentUser()!
  const profile = getStudentProfile(user.id) ?? MOCK_STUDENT_PROFILES.find(p => p.userId === user.id)!
  const submissions = getStudentSubmissions(user.id)

  if (!subjectId || !(profile.subjectIds as string[]).includes(subjectId)) {
    navigate(ROUTES.STUDENT_HOME, { replace: true })
    return null
  }

  const assignments = MOCK_ASSIGNMENTS.filter(
    a => a.classId === profile.classId && a.subjectId === subjectId,
  )
  const notes = MOCK_NOTES.filter(
    n => n.classId === profile.classId && n.subjectId === subjectId,
  )

  function handleUploadRequest(a: Assignment) {
    setUploadTarget(a)
    setUploadOpen(true)
  }

  function handleSubmitted() {
    setUploadOpen(false)
    setRefreshKey(k => k + 1)
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      {/* Hero */}
      <Box sx={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)', py: { xs: 3, md: 5 }, px: 2 }}>
        <Container maxWidth="lg">
          <Stack direction="row" alignItems="center" spacing={1} mb={1}>
            <Tooltip title="Back to dashboard">
              <IconButton size="small" onClick={() => navigate(ROUTES.STUDENT_HOME)}>
                <ArrowBackIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Typography variant="caption" color="text.secondary">Dashboard</Typography>
          </Stack>
          <Typography variant="h5" fontWeight={700}>
            {SUBJECTS_MAP[subjectId as SubjectId]} — Class {profile.classId}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {assignments.length} assignment{assignments.length !== 1 ? 's' : ''} · {notes.length} note{notes.length !== 1 ? 's' : ''}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 }, flex: 1 }}>
        <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}
          >
            <Tab label="Assignments" />
            <Tab label="Notes" />
          </Tabs>
          <Box sx={{ p: { xs: 2, md: 3 } }}>
            {tab === 0 && (
              <PendingAssignmentsList
                key={refreshKey}
                assignments={assignments}
                submissions={submissions}
                onUpload={handleUploadRequest}
              />
            )}
            {tab === 1 && <NotesSection notes={notes} />}
          </Box>
        </Paper>
      </Container>

      <SubmissionUpload
        assignment={uploadTarget}
        studentId={user.id}
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onSubmitted={handleSubmitted}
      />

      <Footer />
    </Box>
  )
}
