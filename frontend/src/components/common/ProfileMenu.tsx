import { useState } from 'react'
import {
  IconButton,
  Avatar,
  Popover,
  Box,
  Typography,
  Chip,
  Divider,
  Button,
} from '@mui/material'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import LogoutIcon from '@mui/icons-material/Logout'
import { useNavigate } from 'react-router-dom'
import { signOut } from '../../state/sessionStore'
import { CLASSES_MAP, SUBJECTS_MAP } from '../../data/mockData'
import { ROUTES } from '../../router/routes'
import type { User, StudentProfile, TeacherProfile } from '../../types/domain'

interface Props {
  user: User
  studentProfile?: StudentProfile | null
  teacherProfile?: TeacherProfile | null
}

export default function ProfileMenu({ user, studentProfile, teacherProfile }: Props) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const navigate = useNavigate()

  const initials = user.name.charAt(0).toUpperCase()

  // Student subjects labels
  const studentSubjects = studentProfile?.subjectIds.map(sid => SUBJECTS_MAP[sid] ?? sid) ?? []

  // Teacher subjects summary
  const teacherLines: string[] = teacherProfile
    ? Object.entries(teacherProfile.subjectsByClass).flatMap(([cls, subs]) =>
        (subs ?? []).map(s => `${CLASSES_MAP[cls as keyof typeof CLASSES_MAP]} – ${SUBJECTS_MAP[s as keyof typeof SUBJECTS_MAP]}`)
      )
    : []

  return (
    <>
      <IconButton onClick={(e) => setAnchor(e.currentTarget)} aria-label="profile">
        <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36, fontSize: 16, fontWeight: 700 }}>
          {initials}
        </Avatar>
      </IconButton>

      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{ sx: { borderRadius: 3, minWidth: 270, p: 2 } }}
      >
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 700 }}>{initials}</Avatar>
          <Box overflow="hidden">
            <Typography fontWeight={600} noWrap>{user.name}</Typography>
            <Typography variant="body2" color="text.secondary" noWrap>{user.email}</Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 1.5 }} />

        <Row label="DOB" value={user.dob} />

        {studentProfile && (
          <>
            <Row label="Class" value={CLASSES_MAP[studentProfile.classId] ?? studentProfile.classId} />
            {studentSubjects.length > 0 && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="caption" color="text.secondary">Subjects</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 0.5 }}>
                  {studentSubjects.map(s => (
                    <Chip key={s} label={s} size="small" color="primary" variant="outlined" />
                  ))}
                </Box>
              </Box>
            )}
          </>
        )}

        {teacherProfile && teacherLines.length > 0 && (
          <Box sx={{ mt: 1 }}>
            <Typography variant="caption" color="text.secondary">Teaching</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25, mt: 0.5 }}>
              {teacherLines.map(line => (
                <Typography key={line} variant="caption" fontWeight={500}>{line}</Typography>
              ))}
            </Box>
          </Box>
        )}

        <Divider sx={{ my: 1.5 }} />

        <Button
          startIcon={<LogoutIcon />}
          fullWidth
          size="small"
          color="error"
          onClick={() => { signOut(); navigate(ROUTES.SIGN_IN) }}
        >
          Sign Out
        </Button>
      </Popover>
    </>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Typography variant="caption" fontWeight={500}>{value}</Typography>
    </Box>
  )
}
