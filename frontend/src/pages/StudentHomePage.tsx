import {
  Box, Container, Typography, Grid, Card, CardActionArea,
  CardContent, Chip, Stack, Avatar,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import ScienceIcon from '@mui/icons-material/Science'
import FunctionsIcon from '@mui/icons-material/Functions'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { getCurrentUser, getStudentProfile } from '../state/sessionStore'
import { SUBJECTS_MAP, MOCK_ASSIGNMENTS, MOCK_STUDENT_PROFILES } from '../data/mockData'
import { assignmentStatus } from '../types/domain'
import { studentSubjectPath } from '../router/routes'
import type { SubjectId } from '../types/domain'

const SUBJECT_ICONS: Record<SubjectId, React.ReactNode> = {
  biology: <ScienceIcon />,
  physics: <MenuBookIcon />,
  maths: <FunctionsIcon />,
}

const SUBJECT_COLORS: Record<SubjectId, string> = {
  biology: '#10B981',
  physics: '#3B82F6',
  maths: '#F59E0B',
}

export default function StudentHomePage() {
  const navigate = useNavigate()
  const user = getCurrentUser()!
  const profile = getStudentProfile(user.id) ?? MOCK_STUDENT_PROFILES.find(p => p.userId === user.id)!

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <Box
        sx={{
          background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)',
          py: { xs: 4, md: 6 },
          px: 2,
        }}
      >
        <Container maxWidth="lg">
          <Stack direction="row" alignItems="center" spacing={2} mb={1}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48, fontWeight: 700 }}>
              {user.name.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700}>
                Hello, {user.name.split(' ')[0]}!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Class {profile.classId} — {profile.subjectIds.map(s => SUBJECTS_MAP[s]).join(', ')}
              </Typography>
            </Box>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, flex: 1 }}>
        <Typography variant="h6" fontWeight={700} mb={3}>
          Your Subjects
        </Typography>

        <Grid container spacing={3}>
          {profile.subjectIds.map(subjectId => {
            const assignments = MOCK_ASSIGNMENTS.filter(
              a => a.classId === profile.classId && a.subjectId === subjectId,
            )
            const pendingCount = assignments.filter(a => assignmentStatus(a) === 'pending').length
            const color = SUBJECT_COLORS[subjectId as SubjectId]

            return (
              <Grid key={subjectId} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    height: '100%',
                    '&:hover': {
                      borderColor: 'primary.light',
                      boxShadow: '0 8px 24px rgba(79,70,229,0.12)',
                      transform: 'translateY(-2px)',
                      transition: 'all 0.2s ease',
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => navigate(studentSubjectPath(subjectId as SubjectId))}
                    sx={{ height: '100%' }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          bgcolor: `${color}20`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color,
                          mb: 2,
                        }}
                      >
                        {SUBJECT_ICONS[subjectId as SubjectId]}
                      </Box>
                      <Typography variant="h6" fontWeight={700} mb={0.5}>
                        {SUBJECTS_MAP[subjectId as SubjectId]}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" mb={2}>
                        {assignments.length} assignment{assignments.length !== 1 ? 's' : ''}
                      </Typography>
                      {pendingCount > 0 ? (
                        <Chip
                          label={`${pendingCount} pending`}
                          size="small"
                          color="warning"
                          variant="outlined"
                        />
                      ) : (
                        <Chip
                          label="All done!"
                          size="small"
                          color="success"
                          variant="outlined"
                        />
                      )}
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      </Container>

      <Footer />
    </Box>
  )
}
