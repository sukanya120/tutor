import { useState } from 'react'
import {
  TextField, Button, MenuItem, Stack, Typography, Checkbox,
  FormControlLabel, Alert, FormGroup, FormLabel, FormControl,
} from '@mui/material'
import { validateEmail, validatePassword, validateDob, validateName } from '../../utils/validation'
import { CLASSES_MAP, SUBJECTS_MAP, CLASS_IDS, SUBJECT_IDS } from '../../data/mockData'
import type { StudentProfile, User } from '../../types/domain'

interface StudentFormValues {
  name: string
  email: string
  password: string
  confirm: string
  dob: string
  classId: string
  subjectIds: string[]
}

const EMPTY: StudentFormValues = { name: '', email: '', password: '', confirm: '', dob: '', classId: '', subjectIds: [] }

interface Props {
  onSubmit: (user: Omit<User, 'id'>, profile: Omit<StudentProfile, 'userId'>) => void
}

export default function StudentRegistrationForm({ onSubmit }: Props) {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState<Partial<StudentFormValues & { form: string }>>({})

  function set(field: keyof StudentFormValues, val: string) {
    setV(prev => ({ ...prev, [field]: val }))
  }

  function toggleSubject(id: string) {
    setV(prev => ({
      ...prev,
      subjectIds: prev.subjectIds.includes(id)
        ? prev.subjectIds.filter(s => s !== id)
        : [...prev.subjectIds, id],
    }))
  }

  function validate(): boolean {
    const e: typeof errors = {}
    const nameErr = validateName(v.name)
    if (nameErr) e.name = nameErr
    const emailErr = validateEmail(v.email)
    if (emailErr) e.email = emailErr
    const pwErr = validatePassword(v.password)
    if (pwErr) e.password = pwErr
    if (v.password !== v.confirm) e.confirm = 'Passwords do not match'
    const dobErr = validateDob(v.dob)
    if (dobErr) e.dob = dobErr
    if (!v.classId) e.classId = 'Please select a class'
    if (v.subjectIds.length === 0) e.form = 'Please select at least one subject'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit() {
    if (!validate()) return
    const user: Omit<User, 'id'> = {
      name: v.name.trim(),
      email: v.email.trim().toLowerCase(),
      password: v.password,
      role: 'student',
      dob: v.dob,
    }
    const profile: Omit<StudentProfile, 'userId'> = {
      classId: v.classId as StudentProfile['classId'],
      subjectIds: v.subjectIds as StudentProfile['subjectIds'],
    }
    onSubmit(user, profile)
  }

  return (
    <Stack spacing={2}>
      <TextField
        label="Full Name"
        value={v.name}
        onChange={e => set('name', e.target.value)}
        error={!!errors.name}
        helperText={errors.name}
        fullWidth
        size="small"
      />
      <TextField
        label="Email"
        type="email"
        value={v.email}
        onChange={e => set('email', e.target.value)}
        error={!!errors.email}
        helperText={errors.email}
        fullWidth
        size="small"
      />
      <TextField
        label="Date of Birth"
        type="date"
        value={v.dob}
        onChange={e => set('dob', e.target.value)}
        InputLabelProps={{ shrink: true }}
        error={!!errors.dob}
        helperText={errors.dob}
        fullWidth
        size="small"
      />
      <TextField
        label="Class"
        select
        value={v.classId}
        onChange={e => set('classId', e.target.value)}
        error={!!errors.classId}
        helperText={errors.classId}
        fullWidth
        size="small"
      >
        {CLASS_IDS.map(id => (
          <MenuItem key={id} value={id}>
            {CLASSES_MAP[id]}
          </MenuItem>
        ))}
      </TextField>

      {/* Subjects */}
      <FormControl error={!!errors.form}>
        <FormLabel sx={{ fontSize: 13, mb: 0.5 }}>Subjects</FormLabel>
        <FormGroup row>
          {SUBJECT_IDS.map(id => (
            <FormControlLabel
              key={id}
              control={
                <Checkbox
                  size="small"
                  checked={v.subjectIds.includes(id)}
                  onChange={() => toggleSubject(id)}
                />
              }
              label={<Typography variant="body2">{SUBJECTS_MAP[id]}</Typography>}
            />
          ))}
        </FormGroup>
        {errors.form && <Typography variant="caption" color="error">{errors.form}</Typography>}
      </FormControl>

      <TextField
        label="Password"
        type="password"
        value={v.password}
        onChange={e => set('password', e.target.value)}
        error={!!errors.password}
        helperText={errors.password ?? 'Min 8 chars, upper + lower + digit + special'}
        fullWidth
        size="small"
      />
      <TextField
        label="Confirm Password"
        type="password"
        value={v.confirm}
        onChange={e => set('confirm', e.target.value)}
        error={!!errors.confirm}
        helperText={errors.confirm}
        fullWidth
        size="small"
      />

      <Button variant="contained" fullWidth onClick={handleSubmit} sx={{ mt: 1 }}>
        Create Account
      </Button>
    </Stack>
  )
}
