# Tutor.in — Quickstart Guide

## Prerequisites

- Node.js 18+ installed

---

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Demo Accounts

All accounts use the password: **`Password@1`**

| Role    | Name             | Email            | Class / Subjects                       |
| ------- | ---------------- | ---------------- | -------------------------------------- |
| Student | Aryan Sharma     | aryan@tutor.in   | Class 9 — Maths, Physics               |
| Student | Priya Mehta      | priya@tutor.in   | Class 10 — Biology, Maths              |
| Teacher | Dr. Neha Kapoor  | neha@tutor.in    | Class 9 (Maths, Physics), Class 10 (Maths) |
| Teacher | Mr. Rohit Verma  | rohit@tutor.in   | Class 8/9/10 (Biology), Class 10 (Physics) |

---

## Test Scenarios

### US1 – Landing Page (no login required)
1. Open **http://localhost:5173** → should see hero, feature cards, CTA banner, header & footer.
2. Click **Sign In** in the header → navigates to the sign-in page.
3. Click **Get Started** or **Join Today** → same navigation.
4. Click the **Tutor.in** logo in the header → stays on / returns to landing page.
5. Click the **Tutor.in** logo from within a protected route → redirects to `/` (landing).

---

### US2 – Authentication

#### Sign In (student)
1. Navigate to `/sign-in`.
2. Enter `aryan@tutor.in` / `Password@1` → click **Sign In** → redirected to `/student`.

#### Sign In (teacher)
1. Enter `neha@tutor.in` / `Password@1` → click **Sign In** → redirected to `/teacher`.

#### Invalid credentials
1. Enter wrong password → red alert "Invalid email or password".

#### Registration (student)
1. Click **Sign up** on the sign-in page → modal opens.
2. Select **I'm a Student** tab.
3. Fill in all fields (new email, valid password, class, at least one subject) → **Create Account**.
4. Success toast → modal closes → sign in with the new account.

#### Registration (teacher)
1. Open modal → **I'm a Teacher** tab.
2. Expand class accordions and tick subjects → **Create Account**.

#### Forgot Password
1. Click **Forgot password?** → placeholder page with a "Back to Sign In" button.

---

### US3 – Student Dashboard

1. Sign in as **Aryan Sharma** (`aryan@tutor.in`).
2. Homework cards show Class 9 subjects — Maths and Physics.
3. Click **Maths** card → subject page with **Assignments** and **Notes** tabs.
4. **Assignments tab**: 2 assignments (one "Pending" due May 2026, one "Overdue" due Jan 2026).
5. Click **Upload** on the pending assignment → dialog opens.
6. Try to upload a non-PDF → validation error "Only PDF files are accepted".
7. Upload a valid `.pdf` → progress bar → "Submitted" chip + button disabled.
8. Revisit the page → still shows "Submitted" (persisted in localStorage).
9. **Notes tab**: displays 1 note with title and description.
10. Switch to **Physics** subject → Notes tab shows empty state "No notes yet".

---

### US4 – Teacher Dashboard

1. Sign in as **Dr. Neha Kapoor** (`neha@tutor.in`).
2. Dashboard shows Class 9 (Maths, Physics) and Class 10 (Maths) grouped by class.
3. Click **Maths → Class 9** → subject page opens.
4. **Assignments tab**: shows an upload form; fill in title + due date + PDF → **Upload Assignment** → success alert.
5. **Notes tab**: fill in title + optional description + PDF → **Upload Notes** → success alert.
6. **Submissions tab**: lists all student submissions (if any) with student name, file name, date.

---

## Building for Production

```bash
cd frontend
npm run build
```

Output is in `frontend/dist/`. Serve with any static host (Netlify, Vercel, etc.).

---

## Running Tests

```bash
cd frontend
npm run test
```

Runs Vitest in watch mode. One-shot run:

```bash
npm run test -- --run
```

---

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/           # RegisterModal, StudentRegistrationForm, TeacherRegistrationForm
│   │   ├── common/         # EmptyState, StatusAlert, ProfileMenu
│   │   ├── layout/         # Header, Footer
│   │   ├── student/        # PendingAssignmentsList, NotesSection, SubmissionUpload
│   │   └── teacher/        # AssignmentUploadPanel, NotesUploadPanel, SubmissionReviewTable
│   ├── data/
│   │   └── mockData.ts     # All seed data and lookup maps
│   ├── pages/              # LandingPage, SignInPage, StudentHomePage, …
│   ├── router/             # AppRouter, guards, routes
│   ├── state/
│   │   └── sessionStore.ts # localStorage-backed session + submission state
│   ├── theme/              # MUI custom theme
│   ├── types/
│   │   └── domain.ts       # All TypeScript domain types
│   └── utils/              # validation.ts, fileValidation.ts
└── package.json
```

---

## Notes

- **No backend** — all data lives in `localStorage`. Clearing browser storage resets to seed data.
- File uploads are **simulated** (1-second mock delay); no files are actually stored.
- Password reset is a placeholder page only.
