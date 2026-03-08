import { Box, Typography, Stack, Paper } from '@mui/material'
import ArticleIcon from '@mui/icons-material/Article'
import EmptyState from '../common/EmptyState'
import type { Note } from '../../types/domain'

interface Props {
  notes: Note[]
}

export default function NotesSection({ notes }: Props) {
  if (notes.length === 0) {
    return (
      <EmptyState
        icon={<ArticleIcon sx={{ fontSize: 40, color: 'text.disabled' }} />}
        title="No notes yet"
        description="Your teacher hasn't uploaded any notes for this subject yet."
      />
    )
  }

  return (
    <Stack spacing={2}>
      {notes.map(note => (
        <Paper
          key={note.id}
          elevation={0}
          sx={{ p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}
        >
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                bgcolor: 'rgba(79,70,229,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ArticleIcon sx={{ color: 'primary.main', fontSize: 20 }} />
            </Box>
            <Box flex={1}>
              <Typography variant="body1" fontWeight={600} mb={0.5}>
                {note.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={1} sx={{ whiteSpace: 'pre-line' }}>
                {note.content}
              </Typography>
              <Typography variant="caption" color="text.disabled">
                {new Date(note.uploadedAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      ))}
    </Stack>
  )
}
