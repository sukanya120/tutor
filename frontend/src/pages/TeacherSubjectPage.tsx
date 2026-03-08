import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box, Container, Typography, Tabs, Tab, Stack,
  IconButton, Tooltip, Grid,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import AssignmentUploadPanel from '../components/teacher/AssignmentUploadPanel'
import NotesUploadPanel from '../components/teacher/NotesUploadPanel'
import SubmissionReviewTable from '../components/teacher/SubmissionReviewTable'
import { getCurrentUser, getTeacherProfile } from '../state/sessionStore'
import { SUBJECTS_MAP, CLASSES_MAP, MOCK_ASSIGNMENTS, MOCK_TEACHER_PROFILES } from '../data/mockData'
import { ROUTES } from '../router/routes'
import type { ClassId, SubjectId } from '../types/domain'

export default function TeacherSubjectPage() {
  const { classId, subjectId } = useParams<{ classId: string; subjectId: string }>()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)

  const user = getCurrentUser()!
  const profile = getTeacherProfile(user.id) ?? MOCK_TEACHER_PROFILES.find(p => p.userId === user.id)!

  // Guard: check teacher actually teaches this class+subject
  const teachesThis = profile.subjectsByClass[classId as ClassId]?.includes(subjectId as SubjectId)
  if (!classId || !subjectId || !teachesThis) {
    navigate(ROUTES.TEACHER_HOME, { replace: true })
    return null
  }

  const assignments = MOCK_ASSIGNMENTS.filter(
    a => a.classId === classId && a.subjectId === subjectId,
  )

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      {/* Hero */}
      <Box sx={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)', py: { xs: 3, md: 5 }, px: 2 }}>
        <Container maxWidth="lg">
          <Stack direction="row" alignItems="center" spacing={1} mb={1}>
            <Tooltip title="Back to dashboard">
              <IconButton size="small" onClick={() => navigate(ROUTES.TEACHER_HOME)}>
                <ArrowBackIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Typography variant="caption" color="text.secondary">Dashboard</Typography>
          </Stack>
          <Typography variant="h5" fontWeight={700}>
            {SUBJECTS_MAP[subjectId as SubjectId]} — {CLASSES_MAP[classId as ClassId]}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {assignments.length} assignment{assignments.length !== 1 ? 's' : ''}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 }, flex: 1 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
          <Tab label="Assignments" />
          <Tab label="Notes" />
          <Tab label="Submissions" />
        </Tabs>

        {tab === 0 && (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <AssignmentUploadPanel classId={classId as ClassId} subjectId={subjectId as SubjectId} />
            </Grid>
          </Grid>
        )}

        {tab === 1 && (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <NotesUploadPanel classId={classId as ClassId} subjectId={subjectId as SubjectId} />
            </Grid>
          </Grid>
        )}

        {tab === 2 && (
          <SubmissionReviewTable assignments={assignments} />
        )}
      </Container>

      <Footer />
    </Box>
  )
}
