import {
  Box, Typography, Table, TableHead, TableRow, TableCell,
  TableBody, Chip, Paper, Stack,
} from '@mui/material'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import EmptyState from '../common/EmptyState'
import { getSubmissionsForAssignment } from '../../state/sessionStore'
import type { Assignment } from '../../types/domain'
import { MOCK_USERS } from '../../data/mockData'

interface Props {
  assignments: Assignment[]
}

function userName(studentId: string): string {
  return MOCK_USERS.find(u => u.id === studentId)?.name ?? studentId
}

export default function SubmissionReviewTable({ assignments }: Props) {
  const allSubmissions = assignments.flatMap(a =>
    getSubmissionsForAssignment(a.id).map(s => ({ ...s, assignment: a }))
  )

  if (allSubmissions.length === 0) {
    return (
      <EmptyState
        icon={<CheckCircleOutlineIcon sx={{ fontSize: 40, color: 'text.disabled' }} />}
        title="No submissions yet"
        description="Students haven't submitted any assignments for this subject yet."
      />
    )
  }

  return (
    <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
      <Box sx={{ overflowX: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: 'grey.50' }}>
              <TableCell sx={{ fontWeight: 700 }}>Student</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Assignment</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>File</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Submitted At</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {allSubmissions.map((s, idx) => (
              <TableRow key={idx} hover>
                <TableCell>{userName(s.studentId)}</TableCell>
                <TableCell>{s.assignment.title}</TableCell>
                <TableCell>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
                    {s.pdfFileName}
                  </Typography>
                </TableCell>
                <TableCell>
                  {new Date(s.submittedAt).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric',
                  })}
                </TableCell>
                <TableCell>
                  <Chip label="Received" color="success" size="small" variant="outlined" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Paper>
  )
}
