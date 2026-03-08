import { useState } from 'react'
import {
  TextField, Button, Stack, Typography, Checkbox,
  FormControlLabel, FormGroup, FormLabel, FormControl,
  Accordion, AccordionSummary, AccordionDetails, Box
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { validateEmail, validatePassword, validateDob, validateName } from '../../utils/validation'
import { CLASSES_MAP, SUBJECTS_MAP, CLASS_IDS, SUBJECT_IDS } from '../../data/mockData'
import type { TeacherProfile, User, ClassId, SubjectId } from '../../types/domain'

type SubjectsByClass = Partial<Record<ClassId, SubjectId[]>>

interface TeacherFormValues {
  name: string
  email: string
  password: string
  confirm: string
  dob: string
  subjectsByClass: SubjectsByClass
}

const EMPTY: TeacherFormValues = {
  name: '', email: '', password: '', confirm: '', dob: '',
  subjectsByClass: {},
}

interface Props {
  onSubmit: (user: Omit<User, 'id'>, profile: Omit<TeacherProfile, 'userId'>) => void
}

export default function TeacherRegistrationForm({ onSubmit }: Props) {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof TeacherFormValues | 'form', string>>>({})

  function set(field: keyof Omit<TeacherFormValues, 'subjectsByClass'>, val: string) {
    setV(prev => ({ ...prev, [field]: val }))
  }

  function toggleSubject(classId: ClassId, subjectId: SubjectId) {
    setV(prev => {
      const cur = prev.subjectsByClass[classId] ?? []
      const next = cur.includes(subjectId)
        ? cur.filter(s => s !== subjectId)
        : [...cur, subjectId]
      return {
        ...prev,
        subjectsByClass: { ...prev.subjectsByClass, [classId]: next },
      }
    })
  }

  function totalSelections(): number {
    return Object.values(v.subjectsByClass).reduce((sum, arr) => sum + (arr?.length ?? 0), 0)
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
    if (totalSelections() === 0) e.form = 'Assign at least one subject to one class'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit() {
    if (!validate()) return
    // Remove empty classes
    const cleaned: SubjectsByClass = {}
    for (const [cls, subjects] of Object.entries(v.subjectsByClass)) {
      if (subjects && subjects.length > 0) {
        cleaned[cls as ClassId] = subjects
      }
    }
    const user: Omit<User, 'id'> = {
      name: v.name.trim(),
      email: v.email.trim().toLowerCase(),
      password: v.password,
      role: 'teacher',
      dob: v.dob,
    }
    const profile: Omit<TeacherProfile, 'userId'> = {
      subjectsByClass: cleaned,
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

      {/* Nested class → subject dropdowns */}
      <Box>
        <FormLabel sx={{ fontSize: 13, mb: 1, display: 'block' }}>
          Classes &amp; Subjects You Teach
        </FormLabel>
        {CLASS_IDS.map(classId => {
          const selected = v.subjectsByClass[classId as ClassId] ?? []
          return (
            <Accordion
              key={classId}
              disableGutters
              elevation={0}
              sx={{ border: '1px solid', borderColor: 'divider', mb: 1, borderRadius: 2, '&:before': { display: 'none' } }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="body2" fontWeight={600}>
                  {CLASSES_MAP[classId as ClassId]}
                  {selected.length > 0 && (
                    <Typography component="span" variant="caption" color="primary.main" ml={1}>
                      ({selected.length} selected)
                    </Typography>
                  )}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <FormControl component="fieldset">
                  <FormGroup row>
                    {SUBJECT_IDS.map(subId => (
                      <FormControlLabel
                        key={subId}
                        control={
                          <Checkbox
                            size="small"
                            checked={selected.includes(subId as SubjectId)}
                            onChange={() => toggleSubject(classId as ClassId, subId as SubjectId)}
                          />
                        }
                        label={<Typography variant="body2">{SUBJECTS_MAP[subId]}</Typography>}
                      />
                    ))}
                  </FormGroup>
                </FormControl>
              </AccordionDetails>
            </Accordion>
          )
        })}
        {errors.form && <Typography variant="caption" color="error">{errors.form}</Typography>}
      </Box>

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
