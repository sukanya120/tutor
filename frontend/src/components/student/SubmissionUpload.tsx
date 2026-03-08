import { useState, useRef } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Typography, Box, IconButton, Alert, Stack, LinearProgress,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import { validatePdfFile } from '../../utils/fileValidation'
import { submitAssignment } from '../../state/sessionStore'
import type { Assignment } from '../../types/domain'

interface Props {
  assignment: Assignment | null
  studentId: string
  open: boolean
  onClose: () => void
  onSubmitted: () => void
}

export default function SubmissionUpload({ assignment, studentId, open, onClose, onSubmitted }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function reset() {
    setFile(null)
    setFileError('')
    setError('')
    setUploading(false)
  }

  function handleClose() {
    reset()
    onClose()
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null
    setFile(selected)
    if (selected) {
      const err = validatePdfFile(selected)
      setFileError(err)
    } else {
      setFileError('')
    }
  }

  function handleSubmit() {
    if (!assignment || !file) { setError('Please select a PDF file.'); return }
    const err = validatePdfFile(file)
    if (err) { setFileError(err); return }
    setUploading(true)
    // Simulate async upload
    setTimeout(() => {
      const success = submitAssignment(assignment.id, studentId, file.name)
      if (!success) {
        setError('You have already submitted this assignment.')
        setUploading(false)
        return
      }
      setUploading(false)
      reset()
      onSubmitted()
    }, 1000)
  }

  if (!assignment) return null

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h6" fontWeight={700}>{assignment.title}</Typography>
          <Typography variant="caption" color="text.secondary">
            Due: {new Date(assignment.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </Typography>
        </Box>
        <IconButton size="small" onClick={handleClose}><CloseIcon fontSize="small" /></IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {uploading && <LinearProgress sx={{ mb: 2 }} />}

        <Box
          onClick={() => inputRef.current?.click()}
          sx={{
            border: '2px dashed',
            borderColor: fileError ? 'error.main' : 'primary.light',
            borderRadius: 3,
            p: 4,
            textAlign: 'center',
            cursor: 'pointer',
            bgcolor: 'rgba(79,70,229,0.03)',
            '&:hover': { bgcolor: 'rgba(79,70,229,0.07)' },
          }}
        >
          <UploadFileIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
          {file ? (
            <Stack spacing={0.5}>
              <Typography variant="body2" fontWeight={600}>{file.name}</Typography>
              <Typography variant="caption" color="text.secondary">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </Typography>
            </Stack>
          ) : (
            <>
              <Typography variant="body2" fontWeight={600}>Click to choose a PDF</Typography>
              <Typography variant="caption" color="text.secondary">PDF only · Max 10 MB</Typography>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </Box>
        {fileError && <Typography variant="caption" color="error" display="block" mt={1}>{fileError}</Typography>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button variant="outlined" onClick={handleClose} disabled={uploading}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!file || !!fileError || uploading}
        >
          Submit Assignment
        </Button>
      </DialogActions>
    </Dialog>
  )
}
