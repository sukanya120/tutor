import {
  Box, List, ListItem, Typography, Button, Chip, Stack, Divider,
} from '@mui/material'
import AssignmentIcon from '@mui/icons-material/Assignment'
import { assignmentStatus } from '../../types/domain'
import type { Assignment, StudentSubmission } from '../../types/domain'
import EmptyState from '../common/EmptyState'

interface Props {
  assignments: Assignment[]
  submissions: StudentSubmission[]
  onUpload: (assignment: Assignment) => void
}

const STATUS_CHIP: Record<string, { label: string; color: 'warning' | 'success' | 'error' | 'default' }> = {
  pending: { label: 'Pending', color: 'warning' },
  submitted: { label: 'Submitted', color: 'success' },
  overdue: { label: 'Overdue', color: 'error' },
}

export default function PendingAssignmentsList({ assignments, submissions, onUpload }: Props) {
  if (assignments.length === 0) {
    return (
      <EmptyState
        icon={<AssignmentIcon sx={{ fontSize: 40, color: 'text.disabled' }} />}
        title="No assignments yet"
        description="Check back later — your teacher will upload assignments here."
      />
    )
  }

  return (
    <List disablePadding>
      {assignments.map((a, idx) => {
        const status = assignmentStatus(a)
        const alreadySubmitted = submissions.some(s => s.assignmentId === a.id)
        const chip = STATUS_CHIP[alreadySubmitted ? 'submitted' : status] ?? STATUS_CHIP.pending

        return (
          <Box key={a.id}>
            <ListItem disableGutters sx={{ py: 2, alignItems: 'flex-start' }}>
              <Stack sx={{ flex: 1 }} spacing={0.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography variant="body1" fontWeight={600}>
                    {a.title}
                  </Typography>
                  <Chip label={chip.label} color={chip.color} size="small" variant="outlined" />
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  Due: {new Date(a.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </Typography>
                {alreadySubmitted && (
                  <Typography variant="caption" color="success.main">
                    ✓ Your submission has been received.
                  </Typography>
                )}
              </Stack>
              <Box ml={2} flexShrink={0}>
                <Button
                  variant={alreadySubmitted ? 'outlined' : 'contained'}
                  size="small"
                  disabled={alreadySubmitted}
                  onClick={() => onUpload(a)}
                  sx={{ minWidth: 100 }}
                >
                  {alreadySubmitted ? 'Submitted' : 'Upload'}
                </Button>
              </Box>
            </ListItem>
            {idx < assignments.length - 1 && <Divider />}
          </Box>
        )
      })}
    </List>
  )
}
