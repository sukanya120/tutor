import { useState, useRef } from 'react'
import {
  Box, Typography, Button, TextField, Stack, Paper, Alert, LinearProgress,
} from '@mui/material'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import { validatePdfFile } from '../../utils/fileValidation'
import type { ClassId, SubjectId } from '../../types/domain'

interface Props {
  classId: ClassId
  subjectId: SubjectId
  onUploaded?: (title: string, dueDate: string, fileName: string) => void
}

export default function AssignmentUploadPanel({ classId, subjectId, onUploaded }: Props) {
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState('')
  const [titleErr, setTitleErr] = useState('')
  const [dueDateErr, setDueDateErr] = useState('')
  const [uploading, setUploading] = useState(false)
  const [success, setSuccess] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null
    setFile(f)
    setFileError(f ? (validatePdfFile(f) ?? '') : '')
  }

  function validate() {
    let ok = true
    if (!title.trim()) { setTitleErr('Title is required'); ok = false } else setTitleErr('')
    if (!dueDate) { setDueDateErr('Due date is required'); ok = false } else setDueDateErr('')
    if (!file || fileError) ok = false
    return ok
  }

  function handleUpload() {
    if (!validate()) return
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setSuccess(`"${title}" uploaded successfully!`)
      onUploaded?.(title, dueDate, file!.name)
      setTitle('')
      setDueDate('')
      setFile(null)
      setTimeout(() => setSuccess(''), 3000)
    }, 1000)
  }

  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="subtitle1" fontWeight={700} mb={2}>
        Upload New Assignment
      </Typography>
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {uploading && <LinearProgress sx={{ mb: 2 }} />}
      <Stack spacing={2}>
        <TextField
          label="Assignment Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          error={!!titleErr}
          helperText={titleErr}
          size="small"
          fullWidth
        />
        <TextField
          label="Due Date"
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          error={!!dueDateErr}
          helperText={dueDateErr}
          size="small"
          fullWidth
        />
        <Box
          onClick={() => inputRef.current?.click()}
          sx={{
            border: '2px dashed',
            borderColor: fileError ? 'error.main' : 'primary.light',
            borderRadius: 2,
            p: 3,
            textAlign: 'center',
            cursor: 'pointer',
            '&:hover': { bgcolor: 'rgba(79,70,229,0.04)' },
          }}
        >
          <UploadFileIcon sx={{ color: 'primary.main', mb: 0.5 }} />
          {file ? (
            <Typography variant="body2" fontWeight={600}>{file.name}</Typography>
          ) : (
            <Typography variant="body2">Click to select assignment PDF</Typography>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </Box>
        {fileError && <Typography variant="caption" color="error">{fileError}</Typography>}
        <Button
          variant="contained"
          onClick={handleUpload}
          disabled={uploading || !file || !!fileError || !title || !dueDate}
        >
          Upload Assignment
        </Button>
      </Stack>
    </Paper>
  )
}
