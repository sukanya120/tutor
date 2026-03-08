import { Box, Container, Typography, Button, Paper } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import SchoolIcon from '@mui/icons-material/School'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { ROUTES } from '../router/routes'

export default function ForgotPasswordPlaceholderPage() {
  const navigate = useNavigate()
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={0} sx={{ p: 5, borderRadius: 4, border: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
          <SchoolIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h5" fontWeight={700} mb={1}>
            Forgot Password
          </Typography>
          <Typography color="text.secondary" variant="body2" mb={4}>
            Password reset is coming soon. Please contact support@tutor.in or ask your admin to reset your password.
          </Typography>
          <Button
            variant="contained"
            fullWidth
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(ROUTES.SIGN_IN)}
          >
            Back to Sign In
          </Button>
        </Paper>
      </Container>
    </Box>
  )
}
