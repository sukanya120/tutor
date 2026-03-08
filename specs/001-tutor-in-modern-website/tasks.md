# Tasks: Tutor.in Modern Website

**Input**: Design documents from `/specs/001-tutor-in-modern-website/`  
**Prerequisites**: spec.md (available), plan.md (not present; task list derived from approved stack decisions: React + TypeScript + MUI + mock data)

**Tests**: Critical-path tests are included (auth flow, role routing, validation, upload rules).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., [US1], [US2], [US3], [US4])

## Path Conventions

- Web app: `frontend/` with source in `frontend/src/` and tests in `frontend/src/**/*.test.ts(x)`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize React + TypeScript + MUI project structure and tooling.

- [ ] T001 Create React + TypeScript + Vite app scaffold in frontend/package.json
- [ ] T002 Configure TypeScript and Vite in frontend/tsconfig.json and frontend/vite.config.ts
- [ ] T003 [P] Add base HTML entry and scripts in frontend/index.html and frontend/src/main.tsx
- [ ] T004 [P] Install and configure MUI dependencies in frontend/package.json
- [ ] T005 [P] Configure linting and formatting in frontend/.eslintrc.cjs and frontend/.prettierrc
- [ ] T006 [P] Add test runner setup (Vitest + Testing Library) in frontend/vitest.config.ts and frontend/src/test/setupTests.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build core shared architecture required by all user stories.

**⚠️ CRITICAL**: No user story work begins before this phase is complete.

- [ ] T007 Create app routing shell and route constants in frontend/src/router/AppRouter.tsx and frontend/src/router/routes.ts
- [ ] T008 [P] Implement session store with localStorage persistence in frontend/src/state/sessionStore.ts
- [ ] T009 [P] Define domain types and enums in frontend/src/types/domain.ts
- [ ] T010 [P] Seed global mock dataset (users/classes/subjects/assignments/notes) in frontend/src/data/mockData.ts
- [ ] T011 [P] Implement shared form and auth validation helpers in frontend/src/utils/validation.ts
- [ ] T012 [P] Implement PDF validation utility (type + 10MB limit) in frontend/src/utils/fileValidation.ts
- [ ] T013 [P] Build shared responsive theme and breakpoints in frontend/src/theme/theme.ts
- [ ] T014 Implement role-based route guards in frontend/src/router/guards.tsx
- [ ] T015 Create reusable empty state and feedback components in frontend/src/components/common/EmptyState.tsx and frontend/src/components/common/StatusAlert.tsx

**Checkpoint**: Foundation ready — user stories can start in parallel.

---

## Phase 3: User Story 1 - Public Landing and Authentication Entry (Priority: P1) 🎯 MVP

**Goal**: Deliver landing page with header/footer/hero and sign-in navigation entry.

**Independent Test**: Open landing page, verify responsive header/footer/hero, class dropdown values, and one-click sign-in navigation.

### Tests for User Story 1

- [ ] T016 [P] [US1] Add landing page render and navigation test in frontend/src/pages/LandingPage.test.tsx
- [ ] T017 [P] [US1] Add header dropdown content test for classes 8/9/10 in frontend/src/components/layout/Header.test.tsx

### Implementation for User Story 1

- [ ] T018 [P] [US1] Implement responsive header with logo, class dropdown (display-only), and Sign In CTA in frontend/src/components/layout/Header.tsx
- [ ] T019 [P] [US1] Implement footer with About Us, Contact Us, Join Us mock content in frontend/src/components/layout/Footer.tsx
- [ ] T020 [US1] Implement landing page with hero image section in frontend/src/pages/LandingPage.tsx
- [ ] T021 [US1] Wire landing route and sign-in navigation in frontend/src/router/AppRouter.tsx

**Checkpoint**: US1 is independently functional and testable.

---

## Phase 4: User Story 2 - Sign-In and Role-Aware Registration Modal (Priority: P1)

**Goal**: Deliver sign-in, forgot-password placeholder, and role-toggle registration modal with validation.

**Independent Test**: Complete sign-in and registration flows with student/teacher mode switching and required-field validation.

### Tests for User Story 2

- [ ] T022 [P] [US2] Add sign-in form validation and routing test in frontend/src/pages/SignInPage.test.tsx
- [ ] T023 [P] [US2] Add registration modal role-toggle and required-fields test in frontend/src/components/auth/RegisterModal.test.tsx
- [ ] T024 [P] [US2] Add password policy and DOB validation unit tests in frontend/src/utils/validation.test.ts

### Implementation for User Story 2

- [ ] T025 [P] [US2] Implement sign-in page (email as user ID) in frontend/src/pages/SignInPage.tsx
- [ ] T026 [P] [US2] Implement forgot-password placeholder page in frontend/src/pages/ForgotPasswordPlaceholderPage.tsx
- [ ] T027 [US2] Implement role-toggle registration modal shell in frontend/src/components/auth/RegisterModal.tsx
- [ ] T028 [US2] Implement student registration form (single class + multi-subject) in frontend/src/components/auth/StudentRegistrationForm.tsx
- [ ] T029 [US2] Implement teacher registration form (class checklist + nested subject dropdown checkboxes) in frontend/src/components/auth/TeacherRegistrationForm.tsx
- [ ] T030 [US2] Persist registered users to mock/session layer in frontend/src/state/sessionStore.ts
- [ ] T031 [US2] Implement sign-in submit and role-based redirect in frontend/src/pages/SignInPage.tsx

**Checkpoint**: US2 is independently functional and testable.

---

## Phase 5: User Story 3 - Student Home and Subject Workspace (Priority: P1)

**Goal**: Deliver student dashboard, subject filtering, assignment pages, notes visibility, and one-time PDF submission.

**Independent Test**: Sign in as student, verify class + subjects, view pending assignments, open subject page, upload one PDF, and confirm second upload blocked.

### Tests for User Story 3

- [ ] T032 [P] [US3] Add student home filtering and pending assignments test in frontend/src/pages/StudentHomePage.test.tsx
- [ ] T033 [P] [US3] Add subject page due-date partition and notes empty-state test in frontend/src/pages/StudentSubjectPage.test.tsx
- [ ] T034 [P] [US3] Add upload validator test (PDF-only, <=10MB, single submission rule) in frontend/src/components/student/SubmissionUpload.test.tsx

### Implementation for User Story 3

- [ ] T035 [P] [US3] Implement student home page with class title and subjects dropdown in frontend/src/pages/StudentHomePage.tsx
- [ ] T036 [P] [US3] Implement student profile menu/popup in frontend/src/components/common/ProfileMenu.tsx
- [ ] T037 [US3] Implement pending assignments list (not submitted yet) in frontend/src/components/student/PendingAssignmentsList.tsx
- [ ] T038 [US3] Implement student subject page with past/present split by due date in frontend/src/pages/StudentSubjectPage.tsx
- [ ] T039 [US3] Implement notes section with “No notes yet” state in frontend/src/components/student/NotesSection.tsx
- [ ] T040 [US3] Implement assignment detail and one-time PDF answer upload in frontend/src/components/student/SubmissionUpload.tsx
- [ ] T041 [US3] Persist submission metadata and block second upload in frontend/src/state/sessionStore.ts

**Checkpoint**: US3 is independently functional and testable.

---

## Phase 6: User Story 4 - Teacher Class/Subject Workspace (Priority: P2)

**Goal**: Deliver teacher class/subject navigation and PDF uploads for assignments/notes with submission review.

**Independent Test**: Sign in as teacher, select class and subject taught, upload assignment/notes PDFs, and view prior student submissions.

### Tests for User Story 4

- [ ] T042 [P] [US4] Add teacher class-to-subject visibility test in frontend/src/pages/TeacherHomePage.test.tsx
- [ ] T043 [P] [US4] Add teacher upload section validation test in frontend/src/pages/TeacherSubjectPage.test.tsx

### Implementation for User Story 4

- [ ] T044 [P] [US4] Implement teacher home page with class dropdown in frontend/src/pages/TeacherHomePage.tsx
- [ ] T045 [US4] Implement teacher class-selected subject selector in frontend/src/components/teacher/TeacherSubjectSelector.tsx
- [ ] T046 [US4] Implement teacher subject workspace page in frontend/src/pages/TeacherSubjectPage.tsx
- [ ] T047 [P] [US4] Implement assignment PDF upload panel in frontend/src/components/teacher/AssignmentUploadPanel.tsx
- [ ] T048 [P] [US4] Implement notes PDF upload panel in frontend/src/components/teacher/NotesUploadPanel.tsx
- [ ] T049 [US4] Implement student submission review section in frontend/src/components/teacher/SubmissionReviewTable.tsx
- [ ] T050 [US4] Persist teacher-created assignments/notes into mock/session layer in frontend/src/state/sessionStore.ts

**Checkpoint**: US4 is independently functional and testable.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Harden quality, responsiveness, and documentation across all stories.

- [ ] T051 [P] Add responsive layout refinements for mobile breakpoints in frontend/src/styles/responsive.css
- [ ] T052 [P] Add accessibility improvements (labels, focus, ARIA) in frontend/src/components/**/*.tsx
- [ ] T053 [P] Add route-level loading and error feedback polish in frontend/src/router/AppRouter.tsx
- [ ] T054 Validate mock seed data rules against SC-009 and SC-012 in frontend/src/data/mockData.ts
- [ ] T055 Update implementation notes and run instructions in specs/001-tutor-in-modern-website/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies, starts immediately.
- **Foundational (Phase 2)**: Depends on Setup, blocks all user stories.
- **User Stories (Phase 3+)**: Depend on Foundational completion.
  - US1, US2, US3 can proceed in priority order and share some components.
  - US4 depends on auth/session and mock data from earlier phases.
- **Polish (Phase 7)**: Depends on completion of desired user stories.

### User Story Dependencies

- **US1 (P1)**: Starts after Phase 2, no dependency on other stories.
- **US2 (P1)**: Starts after Phase 2, uses route/session foundations.
- **US3 (P1)**: Starts after Phase 2, depends on user auth context from US2 for practical flow validation.
- **US4 (P2)**: Starts after Phase 2, depends on user auth context from US2 for practical flow validation.

### Within Each User Story

- Tests first (write and fail), then implementation.
- Page shell before feature widgets.
- Validation and persistence before final wiring.
- Story complete before broad polish.

### Parallel Opportunities

- Setup tasks T003–T006 can run in parallel.
- Foundational tasks T008–T013 can run in parallel.
- In US1, T018 and T019 can run in parallel.
- In US2, T025 and T026 can run in parallel; T028 and T029 can run in parallel after T027.
- In US3, T035 and T036 can run in parallel; T039 and T040 can run in parallel after T038.
- In US4, T047 and T048 can run in parallel after T046.

---

## Parallel Example: User Story 2

```bash
Task: "T025 [US2] Implement sign-in page in frontend/src/pages/SignInPage.tsx"
Task: "T026 [US2] Implement forgot-password placeholder page in frontend/src/pages/ForgotPasswordPlaceholderPage.tsx"
Task: "T028 [US2] Implement student registration form in frontend/src/components/auth/StudentRegistrationForm.tsx"
Task: "T029 [US2] Implement teacher registration form in frontend/src/components/auth/TeacherRegistrationForm.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "T035 [US3] Implement student home page in frontend/src/pages/StudentHomePage.tsx"
Task: "T036 [US3] Implement profile popup in frontend/src/components/common/ProfileMenu.tsx"
Task: "T039 [US3] Implement notes section in frontend/src/components/student/NotesSection.tsx"
Task: "T040 [US3] Implement submission upload in frontend/src/components/student/SubmissionUpload.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "T047 [US4] Implement assignment upload panel in frontend/src/components/teacher/AssignmentUploadPanel.tsx"
Task: "T048 [US4] Implement notes upload panel in frontend/src/components/teacher/NotesUploadPanel.tsx"
Task: "T049 [US4] Implement submission review table in frontend/src/components/teacher/SubmissionReviewTable.tsx"
```

---

## Implementation Strategy

### MVP First (US1)

1. Complete Phase 1 and Phase 2.
2. Complete Phase 3 (US1).
3. Validate landing UX and navigation independently.
4. Demo MVP visual shell.

### Incremental Delivery

1. Add US2 (auth + registration modal) and validate.
2. Add US3 (student workspace) and validate.
3. Add US4 (teacher workspace) and validate.
4. Finish Phase 7 polish.

### Parallel Team Strategy

1. Team completes Setup + Foundational together.
2. Developer A: US1 + shared layout.
3. Developer B: US2 auth and registration.
4. Developer C: US3 student pages.
5. Developer D: US4 teacher pages.
6. Integrate via shared mock/session contracts.

---

## Notes

- [P] tasks indicate different files and minimal direct dependency.
- Story labels maintain traceability to spec user stories.
- Critical-path tests are included by request.
- All data interactions remain mock-data/local state only (no database).
- If a formal plan.md is later added, adjust path conventions and dependencies if needed.
