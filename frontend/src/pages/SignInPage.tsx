import { useState } from 'react'
import {
  Box, Container, Paper, Typography, TextField, Button,
  Link, Stack, Divider,
} from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'
import { useNavigate } from 'react-router-dom'
import { signIn } from '../state/sessionStore'
import { validateEmail } from '../utils/validation'
import StatusAlert from '../components/common/StatusAlert'
import RegisterModal from '../components/auth/RegisterModal'
import { ROUTES } from '../router/routes'

export default function SignInPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailErr, setEmailErr] = useState('')
  const [passwordErr, setPasswordErr] = useState('')
  const [formError, setFormError] = useState('')
  const [registerOpen, setRegisterOpen] = useState(false)

  function validate(): boolean {
    let ok = true
    const eErr = validateEmail(email)
    if (eErr) { setEmailErr(eErr); ok = false } else setEmailErr('')
    if (!password) { setPasswordErr('Password is required'); ok = false } else setPasswordErr('')
    return ok
  }

  function handleSignIn() {
    setFormError('')
    if (!validate()) return
    const user = signIn(email.trim().toLowerCase(), password)
    if (!user) {
      setFormError('Invalid email or password. Please try again.')
      return
    }
    if (user.role === 'student') {
      navigate(ROUTES.STUDENT_HOME, { replace: true })
    } else {
      navigate(ROUTES.TEACHER_HOME, { replace: true })
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSignIn()
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #EEF2FF 0%, #F0F9FF 50%, #F5F3FF 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Container maxWidth="xs">
        {/* Logo */}
        <Box textAlign="center" mb={3}>
          <Box
            sx={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 1,
            }}
          >
            <SchoolIcon sx={{ color: 'white', fontSize: 28 }} />
          </Box>
          <Typography variant="h5" fontWeight={800} color="primary">
            Tutor.in
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}
        >
          <Typography variant="h6" fontWeight={700} mb={0.5}>
            Welcome back
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Sign in to continue to your dashboard.
          </Typography>

          <StatusAlert message={formError} severity="error" />

          <Stack spacing={2} onKeyDown={handleKeyDown}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              error={!!emailErr}
              helperText={emailErr}
              fullWidth
              size="small"
              autoFocus
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              error={!!passwordErr}
              helperText={passwordErr}
              fullWidth
              size="small"
            />
            <Box textAlign="right">
              <Link
                component="button"
                variant="body2"
                onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
                underline="hover"
              >
                Forgot password?
              </Link>
            </Box>
            <Button variant="contained" fullWidth size="large" onClick={handleSignIn}>
              Sign In
            </Button>
          </Stack>

          <Divider sx={{ my: 3 }}>
            <Typography variant="caption" color="text.secondary">OR</Typography>
          </Divider>

          <Typography variant="body2" textAlign="center" color="text.secondary">
            Don't have an account?{' '}
            <Link
              component="button"
              variant="body2"
              fontWeight={600}
              onClick={() => setRegisterOpen(true)}
              underline="hover"
            >
              Sign up
            </Link>
          </Typography>
        </Paper>

        <Typography variant="caption" color="text.disabled" display="block" textAlign="center" mt={3}>
          &copy; {new Date().getFullYear()} Tutor.in — All rights reserved.
        </Typography>
      </Container>

      <RegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        onSuccess={() => setRegisterOpen(false)}
      />
    </Box>
  )
}
