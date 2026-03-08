import { Box, Typography, SxProps, Theme } from '@mui/material'
import InboxIcon from '@mui/icons-material/Inbox'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  sx?: SxProps<Theme>
}

export default function EmptyState({ icon, title, description, action, sx }: EmptyStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
        px: 2,
        textAlign: 'center',
        color: 'text.secondary',
        ...sx,
      }}
    >
      <Box sx={{ fontSize: 56, mb: 2, opacity: 0.4 }}>
        {icon ?? <InboxIcon fontSize="inherit" />}
      </Box>
      <Typography variant="h6" fontWeight={600} gutterBottom color="text.primary">
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" sx={{ mb: 2, maxWidth: 360 }}>
          {description}
        </Typography>
      )}
      {action}
    </Box>
  )
}
