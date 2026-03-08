import { Alert, Collapse } from '@mui/material'
import type { AlertColor } from '@mui/material'

interface StatusAlertProps {
  message: string | null
  severity?: AlertColor
}

export default function StatusAlert({ message, severity = 'error' }: StatusAlertProps) {
  return (
    <Collapse in={Boolean(message)}>
      {message && (
        <Alert severity={severity} sx={{ mb: 2, borderRadius: 2 }}>
          {message}
        </Alert>
      )}
    </Collapse>
  )
}
