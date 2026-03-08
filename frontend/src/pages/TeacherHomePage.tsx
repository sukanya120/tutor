import { useState } from 'react'
import {
  Box, Container, Typography, Grid, Card, CardActionArea,
  CardContent, Chip, Stack, Avatar, Divider,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import ScienceIcon from '@mui/icons-material/Science'
import FunctionsIcon from '@mui/icons-material/Functions'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { getCurrentUser, getTeacherProfile } from '../state/sessionStore'
import { SUBJECTS_MAP, CLASSES_MAP, MOCK_TEACHER_PROFILES } from '../data/mockData'
import { teacherSubjectPath } from '../router/routes'
import type { ClassId, SubjectId } from '../types/domain'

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

export default function TeacherHomePage() {
  const navigate = useNavigate()
  const user = getCurrentUser()!
  const profile = getTeacherProfile(user.id) ?? MOCK_TEACHER_PROFILES.find(p => p.userId === user.id)!

  // Build flat list of (classId, subjectId) pairs for the grid
  const entries: Array<{ classId: ClassId; subjectId: SubjectId }> = []
  for (const [cls, subjects] of Object.entries(profile.subjectsByClass)) {
    for (const sub of subjects ?? []) {
      entries.push({ classId: cls as ClassId, subjectId: sub as SubjectId })
    }
  }

  // Group by classId for display
  const grouped: Record<string, SubjectId[]> = {}
  for (const { classId, subjectId } of entries) {
    if (!grouped[classId]) grouped[classId] = []
    grouped[classId].push(subjectId)
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <Box sx={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)', py: { xs: 4, md: 6 }, px: 2 }}>
        <Container maxWidth="lg">
          <Stack direction="row" alignItems="center" spacing={2} mb={1}>
            <Avatar sx={{ bgcolor: 'secondary.main', width: 48, height: 48, fontWeight: 700 }}>
              {user.name.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700}>
                Hello, {user.name.split(' ')[0]}!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Teaching {entries.length} class–subject combination{entries.length !== 1 ? 's' : ''}
              </Typography>
            </Box>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, flex: 1 }}>
        {Object.entries(grouped).map(([classId, subjects]) => (
          <Box key={classId} mb={5}>
            <Typography variant="h6" fontWeight={700} mb={2}>
              {CLASSES_MAP[classId as ClassId]}
            </Typography>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={3}>
              {subjects.map(subjectId => {
                const color = SUBJECT_COLORS[subjectId]
                return (
                  <Grid key={`${classId}-${subjectId}`} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card
                      elevation={0}
                      sx={{
                        borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%',
                        '&:hover': {
                          borderColor: 'primary.light',
                          boxShadow: '0 8px 24px rgba(79,70,229,0.12)',
                          transform: 'translateY(-2px)',
                          transition: 'all 0.2s ease',
                        },
                      }}
                    >
                      <CardActionArea
                        onClick={() => navigate(teacherSubjectPath(classId, subjectId))}
                        sx={{ height: '100%' }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Box
                            sx={{
                              width: 48, height: 48, borderRadius: 2,
                              bgcolor: `${color}20`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color, mb: 2,
                            }}
                          >
                            {SUBJECT_ICONS[subjectId]}
                          </Box>
                          <Typography variant="h6" fontWeight={700} mb={0.5}>
                            {SUBJECTS_MAP[subjectId]}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {CLASSES_MAP[classId as ClassId]}
                          </Typography>
                          <Chip
                            label="Manage"
                            size="small"
                            variant="outlined"
                            color="primary"
                            sx={{ mt: 2 }}
                          />
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  </Grid>
                )
              })}
            </Grid>
          </Box>
        ))}
      </Container>

      <Footer />
    </Box>
  )
}
