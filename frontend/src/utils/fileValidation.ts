const PDF_MIME = 'application/pdf'
const MAX_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB

export interface FileValidationResult {
  valid: boolean
  error: string | null
}

export function validatePdfFile(file: File): FileValidationResult {
  if (file.type !== PDF_MIME) {
    return { valid: false, error: 'Only PDF files are accepted.' }
  }
  if (file.size > MAX_SIZE_BYTES) {
    return { valid: false, error: 'File size must not exceed 10 MB.' }
  }
  return { valid: true, error: null }
}
