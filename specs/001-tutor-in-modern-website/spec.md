# Feature Specification: Tutor.in Modern Website

**Feature Branch**: `001-tutor-in-modern-website`  
**Created**: 2026-03-06  
**Status**: Draft  
**Input**: User description: "/specify I am buiding a modern website called Tutor.in I want it to look sleek and I want it to stand out. The website will be used for both students and teachers. ... All the data will be mocked and you dont have to fetch anything from anywhere."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Public Landing and Authentication Entry (Priority: P1)

As a visitor, I can view a sleek Tutor.in landing page and open the sign-in page so I can start using the platform as either student or teacher.

**Why this priority**: Without landing and auth entry, neither user role can access the product.

**Independent Test**: Can be fully tested by opening the landing page, validating header/footer/content sections, and navigating to sign-in.

**Acceptance Scenarios**:

1. **Given** I am on the landing page, **When** the page loads, **Then** I see a modern header, hero image area with a student and teacher visual, and a footer.
2. **Given** I am on the header left section, **When** I open class dropdown, **Then** I see exactly class 8, class 9, and class 10 options plus the Tutor.in logo.
3. **Given** I am on the header right section, **When** I click Sign In, **Then** I am navigated to the sign-in page.
4. **Given** I am on the footer, **When** I inspect links, **Then** I see About Us, Contact Us, and Join Us with mock informational content.

---

### User Story 2 - Sign-In and Role-Aware Registration Modal (Priority: P1)

As a new or returning user, I can sign in or register via a role-aware registration modal so that students and teachers can provide required profile and class/subject details.

**Why this priority**: Authentication and registration are core to role-specific experiences.

**Independent Test**: Can be tested by completing sign-in form interactions and opening/registering through student vs teacher modal options with validation.

**Acceptance Scenarios**:

1. **Given** I am on sign-in page, **When** page loads, **Then** I see email, password, Sign In, Forgot Password, and Register controls.
2. **Given** I click Register, **When** modal opens, **Then** I can switch between Student and Teacher using a role toggle inside the modal.
3. **Given** I register as Student, **When** I complete fields, **Then** I must provide first name, last name, email, password, DOB, one class (8/9/10), and one or more subjects (Biology/Physics/Maths).
4. **Given** I register as Teacher, **When** I complete fields, **Then** I must provide first name, last name, email, password, DOB, select one or more classes via dropdown checklist, and for each selected class select one or more subjects via nested dropdown checkboxes (Biology/Physics/Maths).
5. **Given** required fields are incomplete, **When** I click Register in modal, **Then** form-level and field-level validation errors are shown.

---

### User Story 3 - Student Home and Subject Workspace (Priority: P1)

As a signed-in student, I can view my class-specific home, select only my enrolled subjects, and manage assignments and notes per subject.

**Why this priority**: Student assignment workflow is the primary learner value path.

**Independent Test**: Can be tested by signing in as a mocked student, verifying class and subject filtering, opening subject page, and uploading assignment PDF once.

**Acceptance Scenarios**:

1. **Given** I sign in as student, **When** landing on student home, **Then** I see my class name at top and only my registered subjects in a dropdown.
2. **Given** I am on student home, **When** I open profile icon at top-right, **Then** I see my profile information.
3. **Given** I am on student home, **When** I view assignments section, **Then** I see only present assignments not yet submitted.
4. **Given** I choose a subject from my dropdown, **When** subject page opens, **Then** I see past assignments and present assignments (derived from due date) and teacher notes for that subject.
5. **Given** I open an assignment, **When** I upload answer, **Then** only a single PDF answer is accepted per assignment and any second upload attempt is blocked.

---

### User Story 4 - Teacher Class/Subject Workspace (Priority: P2)

As a signed-in teacher, I can select classes and subjects I teach, upload assignment PDFs and notes PDFs, and review previous student assignment submissions.

**Why this priority**: Teacher workflows are essential for content creation and assignment management, but depend on core auth and role routing.

**Independent Test**: Can be tested by signing in as a mocked teacher, choosing class + subject, uploading assignment PDF and notes PDF, and viewing submitted answers list.

**Acceptance Scenarios**:

1. **Given** I sign in as teacher, **When** teacher page loads, **Then** I see class dropdown with only classes I am assigned to.
2. **Given** I select a class, **When** subject options are shown, **Then** I see only subjects I teach for that class.
3. **Given** I open a teacher subject page, **When** page renders, **Then** I see sections for uploading assignment PDFs, uploading notes PDFs, and viewing previous assignment answers by students.

---

### Edge Cases

- What happens when a student has no registered subjects for selected class? Show empty state with guidance to update profile/registration (mock action).
- How does system handle sign-in with unknown credentials in mocked mode? Show deterministic invalid-credentials error.
- What happens when user attempts non-PDF upload for assignment answer? Reject file with clear "PDF only" validation.
- What happens when student attempts second upload for same assignment? Enforce one-answer rule and block the second upload with clear feedback.
- How does teacher experience behave when no assignments/submissions exist yet? Show informative empty states for each section.
- What happens when a subject has no seeded notes (for example Physics in initial mock data)? Show "No notes yet" empty state.
- What happens when password does not meet baseline policy? Show inline validation error and block submit.
- What happens when DOB is invalid or in the future? Show inline DOB validation error and block submit.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render a landing page with header, center hero image section (student + teacher visual), and footer.
- **FR-002**: System MUST provide header left area with Tutor.in logo and class dropdown containing exactly classes 8, 9, and 10 on initial version.
- **FR-003**: System MUST provide header right Sign In button that navigates to sign-in page.
- **FR-004**: System MUST provide footer links About Us, Contact Us, and Join Us populated with mock content.
- **FR-005**: Sign-in page MUST include email field (used as user id), password field, Sign In button, Forgot Password action, and Register action.
- **FR-006**: Register action MUST open a registration modal with an in-modal role toggle supporting Student and Teacher registration flows.
- **FR-007**: Registration for both roles MUST collect first name, last name, email, password, DOB, class selection, subject selection, and Register submit action.
- **FR-008**: Student registration MUST allow exactly one class selection and one-or-more subject selections from Biology, Physics, and Maths.
- **FR-009**: Teacher registration MUST allow one-or-more class selections through a dropdown checklist and one-or-more subject selections for each selected class through nested dropdown checkboxes from Biology, Physics, and Maths.
- **FR-010**: System MUST route authenticated students to Student Home page and authenticated teachers to Teacher Home page.
- **FR-011**: Student Home MUST display student class name prominently and a subject dropdown limited to subjects registered by that student for that class.
- **FR-012**: Student Home MUST expose top-right profile icon that opens student profile information.
- **FR-013**: Student Home MUST list current assignments not yet submitted.
- **FR-014**: Student subject page MUST display past assignments and present assignments based on assignment due date, and teacher notes for selected subject.
- **FR-015**: Student assignment detail MUST support a single PDF answer upload per assignment and MUST block any second upload attempt.
- **FR-021**: Forgot Password action MUST route to a placeholder experience for now (non-functional flow), to be replaced in a later iteration.
- **FR-022**: All three subjects (Biology, Physics, Maths) MUST be available under each class (8, 9, 10) for student selection during registration.
- **FR-023**: Assignment lifecycle status MUST be computed from due date: assignments with due date in the future are present; assignments with due date in the past are past.
- **FR-024**: Assignment uploads and notes uploads MUST accept PDF files only.
- **FR-025**: System MUST NOT impose a hard maximum limit on number of assignments per subject; initial mocked data MUST seed 2 sample assignments per subject in every class and may reuse the same mock assignment content template across subjects/classes.
- **FR-026**: System MUST support multiple notes without hard limit; initial mocked data MUST seed 1 sample note for Maths and 1 sample note for Biology in every class and may reuse the same mock note content template across classes.
- **FR-027**: For subjects without seeded notes in initial mocks, the student subject page MUST display "No notes yet".
- **FR-028**: Each uploaded PDF file (assignment answer, teacher assignment, teacher note) MUST be validated with a maximum file size of 10 MB.
- **FR-029**: Registration password policy MUST require minimum 8 characters including at least one uppercase letter, one lowercase letter, one number, and one special character.
- **FR-030**: DOB input MUST accept only valid dates not in the future; no additional age restriction is applied for MVP.
- **FR-031**: Student profile popup MUST display first name, last name, email, class, selected subjects, and DOB.
- **FR-032**: Landing page class dropdown is display-only for MVP and MUST NOT trigger filtering or navigation.
- **FR-033**: PDF filename can be any valid filename; system MUST NOT enforce custom filename patterns in MVP.
- **FR-034**: Initial mock assignment due dates MUST include one future due date and one past due date per subject in each class to demonstrate present/past lifecycle behavior.
- **FR-016**: Teacher Home MUST display class dropdown with classes assigned to that teacher.
- **FR-017**: Teacher class selection MUST reveal subject options limited to subjects taught by that teacher in that class.
- **FR-018**: Teacher subject page MUST include sections for uploading assignment PDFs, uploading notes PDFs, and viewing previous assignment answers uploaded by students.
- **FR-019**: All user, class, subject, assignment, and notes data MUST be mocked in-app with no external API/data source dependency.
- **FR-020**: UI styling MUST follow a sleek modern visual language with consistent spacing, typography hierarchy, and role-appropriate layouts.

### Key Entities *(include if feature involves data)*

- **User**: Represents authenticated person; attributes include id, role (student/teacher), firstName, lastName, email, passwordHashOrMockPassword, dob.
- **StudentProfile**: Student-specific enrollment attributes; userId, classId (single), selectedSubjectIds (multiple).
- **TeacherProfile**: Teacher-specific assignment attributes; userId, classIds (multiple), subjectIdsByClass.
- **Class**: Academic level entity; id/name in {8, 9, 10}.
- **Subject**: Subject entity; id/name in {Biology, Physics, Maths}.
- **Assignment**: Work item linked to class+subject+teacher; id, title, description, dueDate, status (past/present derived from dueDate), publishedAt, pdfFileMeta.
- **StudentAssignmentSubmission**: Student answer file linked to assignment; assignmentId, studentId, pdfFileMeta, submittedAt, oneSubmissionOnly.
- **Note**: Teacher-provided study material linked to class+subject; id, title, pdfFileMeta, createdAt.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of first-time users can navigate from landing page to sign-in page in one click.
- **SC-002**: 95% of test users can complete role-based registration with valid inputs in under 2 minutes.
- **SC-003**: 100% of student sessions show only student-eligible class/subject options and never expose non-registered subjects.
- **SC-004**: 100% of teacher sessions show only assigned classes and subjects for that class.
- **SC-005**: 100% of assignment upload attempts enforce PDF-only and one-answer-per-assignment constraints for students.
- **SC-006**: 100% of required pages (landing, sign-in, registration modal, student home, student subject page, teacher home, teacher subject page) render successfully using mocked data only.
- **SC-007**: 100% of assignments are categorized into present or past correctly using due date logic.
- **SC-008**: 100% of notes upload attempts enforce PDF-only validation.
- **SC-009**: Mocked seed data consistently renders 2 sample assignments per subject in each class and 1 sample note each for Maths and Biology in each class.
- **SC-010**: Upload validation rejects any PDF file larger than 10 MB with a clear error message.
- **SC-011**: 100% of registration attempts enforce password policy and future-date DOB validation before submission.
- **SC-012**: In seeded mock data, each class-subject pair shows exactly one present and one past assignment based on due date.
