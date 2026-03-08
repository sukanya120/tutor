// ─── Password Validation ──────────────────────────────────────────────────────

const PASSWORD_MIN_LENGTH = 8
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/

export function validatePassword(password: string): string | null {
  if (!password) return 'Password is required.'
  if (password.length < PASSWORD_MIN_LENGTH)
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`
  if (!PASSWORD_REGEX.test(password))
    return 'Password must include uppercase, lowercase, number, and special character.'
  return null
}

// ─── Email Validation ─────────────────────────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email: string): string | null {
  if (!email) return 'Email is required.'
  if (!EMAIL_REGEX.test(email)) return 'Enter a valid email address.'
  return null
}

// ─── DOB Validation ───────────────────────────────────────────────────────────

export function validateDob(dob: string): string | null {
  if (!dob) return 'Date of birth is required.'
  const date = new Date(dob)
  if (isNaN(date.getTime())) return 'Enter a valid date.'
  if (date >= new Date()) return 'Date of birth cannot be in the future.'
  return null
}

// ─── Required Field ───────────────────────────────────────────────────────────

export function validateRequired(value: string, label: string): string | null {
  if (!value || !value.trim()) return `${label} is required.`
  return null
}

// ─── Name Validation ──────────────────────────────────────────────────────────

export function validateName(value: string, label: string): string | null {
  const req = validateRequired(value, label)
  if (req) return req
  if (value.trim().length < 2) return `${label} must be at least 2 characters.`
  return null
}
