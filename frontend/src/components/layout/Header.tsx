import { useNavigate } from 'react-router-dom'
import { AppBar, Toolbar, Box, Button, Typography } from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'
import { ROUTES } from '../../router/routes'
import { getCurrentUser, signOut } from '../../state/sessionStore'

export default function Header() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  function handleAuthAction() {
    if (user) {
      signOut()
      navigate(ROUTES.HOME)
    } else {
      navigate(ROUTES.SIGN_IN)
    }
  }

  return (
    <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 4 } }}>
        {/* Logo */}
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 0.75, cursor: 'pointer' }}
          onClick={() => navigate(ROUTES.HOME)}
        >
          <SchoolIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Tutor.in
          </Typography>
        </Box>

        {/* Sign In / Sign Out */}
        <Button
          variant={user ? 'outlined' : 'contained'}
          size="medium"
          color={user ? 'error' : 'primary'}
          onClick={handleAuthAction}
          sx={{ px: 3 }}
        >
          {user ? 'Sign Out' : 'Sign In'}
        </Button>
      </Toolbar>
    </AppBar>
  )
}
