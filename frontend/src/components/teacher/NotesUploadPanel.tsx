import { useState, useRef } from 'react'
import {
  Box, Typography, Button, TextField, Stack, Paper, Alert, LinearProgress,
} from '@mui/material'
import ArticleIcon from '@mui/icons-material/Article'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import { validatePdfFile } from '../../utils/fileValidation'
import type { ClassId, SubjectId } from '../../types/domain'

interface Props {
  classId: ClassId
  subjectId: SubjectId
  onUploaded?: (title: string, fileName: string) => void
}

export default function NotesUploadPanel({ classId, subjectId, onUploaded }: Props) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState('')
  const [titleErr, setTitleErr] = useState('')
  const [uploading, setUploading] = useState(false)
  const [success, setSuccess] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null
    setFile(f)
    setFileError(f ? (validatePdfFile(f) ?? '') : '')
  }

  function validate() {
    if (!title.trim()) { setTitleErr('Title is required'); return false }
    setTitleErr('')
    return true
  }

  function handleUpload() {
    if (!validate() || !file || fileError) return
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setSuccess(`Notes "${title}" uploaded!`)
      onUploaded?.(title, file!.name)
      setTitle('')
      setContent('')
      setFile(null)
      setTimeout(() => setSuccess(''), 3000)
    }, 1000)
  }

  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="subtitle1" fontWeight={700} mb={2}>
        Upload Class Notes
      </Typography>
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {uploading && <LinearProgress sx={{ mb: 2 }} />}
      <Stack spacing={2}>
        <TextField
          label="Notes Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          error={!!titleErr}
          helperText={titleErr}
          size="small"
          fullWidth
        />
        <TextField
          label="Summary / Description (optional)"
          value={content}
          onChange={e => setContent(e.target.value)}
          multiline
          minRows={2}
          size="small"
          fullWidth
        />
        <Box
          onClick={() => inputRef.current?.click()}
          sx={{
            border: '2px dashed',
            borderColor: fileError ? 'error.main' : 'divider',
            borderRadius: 2,
            p: 3,
            textAlign: 'center',
            cursor: 'pointer',
            '&:hover': { bgcolor: 'rgba(79,70,229,0.04)' },
          }}
        >
          {file ? (
            <>
              <ArticleIcon sx={{ color: 'primary.main', mb: 0.5 }} />
              <Typography variant="body2" fontWeight={600}>{file.name}</Typography>
            </>
          ) : (
            <>
              <UploadFileIcon sx={{ color: 'text.disabled', mb: 0.5 }} />
              <Typography variant="body2">Click to select notes PDF</Typography>
              <Typography variant="caption" color="text.disabled">PDF only · Max 10 MB</Typography>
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
        {fileError && <Typography variant="caption" color="error">{fileError}</Typography>}
        <Button
          variant="outlined"
          onClick={handleUpload}
          disabled={uploading || !file || !!fileError || !title}
        >
          Upload Notes
        </Button>
      </Stack>
    </Paper>
  )
}
