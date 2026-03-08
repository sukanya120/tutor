import { Box, Container, Typography, Paper, Stack, Chip, Grid2 } from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'
import AutoStoriesIcon from '@mui/icons-material/AutoStories'
import GroupsIcon from '@mui/icons-material/Groups'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
const FEATURES = [
  {
    icon: <AutoStoriesIcon sx={{ fontSize: 36, color: 'primary.main' }} />,
    title: 'Structured Assignments',
    desc: 'Teachers upload assignments as PDFs. Students submit answers directly on the platform.',
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 36, color: 'secondary.main' }} />,
    title: 'Class & Subject Focus',
    desc: 'Work across Classes 8–10 with subject-level notes and assignments for Biology, Physics, and Maths.',
  },
  {
    icon: <EmojiEventsIcon sx={{ fontSize: 36, color: '#F59E0B' }} />,
    title: 'Track Your Progress',
    desc: 'Students see pending and completed assignments in one place. Teachers review every submission.',
  },
]

export default function LandingPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #EEF2FF 0%, #F0F9FF 50%, #F5F3FF 100%)',
          py: { xs: 8, md: 14 },
          px: 2,
          flexGrow: 1,
        }}
      >
        <Container maxWidth="lg">
          <Grid2 container spacing={6} alignItems="center">
            {/* Left copy */}
            <Grid2 size={{ xs: 12, md: 6 }}>
              <Stack spacing={3}>
                <Chip
                  label="India's Modern Learning Platform"
                  color="primary"
                  variant="outlined"
                  size="small"
                  sx={{ width: 'fit-content' }}
                />
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: '2rem', md: '3rem' },
                    lineHeight: 1.15,
                  }}
                >
                  Where{' '}
                  <Box
                    component="span"
                    sx={{
                      background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Students
                  </Box>{' '}
                  and{' '}
                  <Box
                    component="span"
                    sx={{
                      background: 'linear-gradient(135deg, #0EA5E9, #6366F1)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Teachers
                  </Box>{' '}
                  Connect
                </Typography>
                <Typography variant="h6" color="text.secondary" fontWeight={400} lineHeight={1.7}>
                  Tutor.in brings assignments, notes, and submissions together in a clean, modern
                  workspace designed for Classes 8, 9, and 10.
                </Typography>
              </Stack>
            </Grid2>

            {/* Right illustration */}
            <Grid2 size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: '0 25px 60px rgba(79,70,229,0.2)',
                  background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #0EA5E9 100%)',
                  minHeight: { xs: 220, md: 420 },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: 2,
                  p: 4,
                }}
              >
                <SchoolIcon sx={{ fontSize: 80, color: 'rgba(255,255,255,0.9)' }} />
                <Typography
                  variant="h4"
                  fontWeight={700}
                  textAlign="center"
                  sx={{ color: 'white' }}
                >
                  Learn Together
                </Typography>
                <Typography
                  variant="body1"
                  textAlign="center"
                  sx={{ color: 'rgba(255,255,255,0.8)', maxWidth: 300 }}
                >
                  A student and teacher, side by side — guided learning, every day.
                </Typography>

                {/* Floating badges */}
                <Box
                  sx={{
                    display: 'flex',
                    gap: 1,
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    mt: 1,
                  }}
                >
                  {['Class 8', 'Class 9', 'Class 10'].map((c) => (
                    <Chip
                      key={c}
                      label={c}
                      size="small"
                      sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 600 }}
                    />
                  ))}
                </Box>
              </Box>
            </Grid2>
          </Grid2>
        </Container>
      </Box>

      {/* ── Feature Cards ─────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h4" fontWeight={700} textAlign="center" mb={6}>
          Everything You Need to Learn & Teach
        </Typography>
        <Grid2 container spacing={3}>
          {FEATURES.map((f) => (
            <Grid2 key={f.title} size={{ xs: 12, sm: 4 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': {
                    borderColor: 'primary.light',
                    boxShadow: '0 8px 24px rgba(79,70,229,0.1)',
                    transform: 'translateY(-2px)',
                    transition: 'all 0.2s ease',
                  },
                }}
              >
                <Box mb={2}>{f.icon}</Box>
                <Typography variant="h6" fontWeight={700} mb={1}>
                  {f.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                  {f.desc}
                </Typography>
              </Paper>
            </Grid2>
          ))}
        </Grid2>
      </Container>

      <Footer />
    </Box>
  )
}
