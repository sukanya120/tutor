import { Box, Container, Link, Typography, Stack } from '@mui/material'

const LINKS = ['About Us', 'Contact Us', 'Join Us']

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)',
        py: 2.5,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems="center"
          justifyContent="space-between"
          gap={1}
        >
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
            © {new Date().getFullYear()} Tutor.in
          </Typography>
          <Stack direction="row" spacing={3}>
            {LINKS.map((label) => (
              <Link
                key={label}
                href="#"
                underline="hover"
                variant="body2"
                sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500, '&:hover': { color: 'white' } }}
              >
                {label}
              </Link>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
