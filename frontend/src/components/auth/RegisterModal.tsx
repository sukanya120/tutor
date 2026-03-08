import { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, IconButton, Tabs, Tab, Box, Typography, Alert,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import StudentRegistrationForm from './StudentRegistrationForm'
import TeacherRegistrationForm from './TeacherRegistrationForm'
import { registerStudent, registerTeacher, emailExists } from '../../state/sessionStore'
import type { StudentProfile, TeacherProfile, User } from '../../types/domain'

interface Props {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function RegisterModal({ open, onClose, onSuccess }: Props) {
  const [tab, setTab] = useState(0) // 0 = student, 1 = teacher
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function handleStudentSubmit(user: Omit<User, 'id'>, profile: Omit<StudentProfile, 'userId'>) {
    setError('')
    if (emailExists(user.email)) {
      setError('An account with this email already exists.')
      return
    }
    registerStudent(user, profile)
    setSuccess('Account created! Please sign in.')
    setTimeout(() => { setSuccess(''); onSuccess() }, 1500)
  }

  function handleTeacherSubmit(user: Omit<User, 'id'>, profile: Omit<TeacherProfile, 'userId'>) {
    setError('')
    if (emailExists(user.email)) {
      setError('An account with this email already exists.')
      return
    }
    registerTeacher(user, profile)
    setSuccess('Account created! Please sign in.')
    setTimeout(() => { setSuccess(''); onSuccess() }, 1500)
  }

  function handleClose() {
    setError('')
    setSuccess('')
    onClose()
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" fontWeight={700}>Create Account</Typography>
        <IconButton size="small" onClick={handleClose}><CloseIcon fontSize="small" /></IconButton>
      </DialogTitle>

      <Tabs
        value={tab}
        onChange={(_, v) => { setTab(v); setError('') }}
        variant="fullWidth"
        sx={{ borderBottom: 1, borderColor: 'divider', px: 3 }}
      >
        <Tab label="I'm a Student" />
        <Tab label="I'm a Teacher" />
      </Tabs>

      <DialogContent sx={{ pt: 3 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Box hidden={tab !== 0}>
          {tab === 0 && <StudentRegistrationForm onSubmit={handleStudentSubmit} />}
        </Box>
        <Box hidden={tab !== 1}>
          {tab === 1 && <TeacherRegistrationForm onSubmit={handleTeacherSubmit} />}
        </Box>
      </DialogContent>
    </Dialog>
  )
}
