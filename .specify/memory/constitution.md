# Web Development Constitution

## Core Principles

### I. SOLID-Driven Design (Non-Negotiable)
- Every module, class, and function MUST have one clear responsibility (SRP).
- Code MUST be open for extension and closed for modification where practical (OCP), favoring composition over inheritance.
- Interfaces and contracts MUST preserve substitutability (LSP); behavior changes require explicit versioning.
- Interfaces MUST stay small and purpose-specific (ISP); avoid “god interfaces.”
- High-level policy MUST depend on abstractions, not concrete frameworks or infrastructure (DIP).
- Each feature MUST define clear boundaries: UI, application/service, domain, and infrastructure layers.

### II. KISS and Readability First
- Prefer the simplest solution that satisfies current requirements; avoid speculative abstractions (YAGNI).
- Functions SHOULD be short, predictable, and named by business intent.
- Avoid hidden side effects; state changes MUST be explicit.
- One file/module SHOULD serve one primary purpose.
- Clever code is prohibited when a straightforward version is possible.

### III. Responsibility Segregation by Architecture
- Web handlers/controllers only orchestrate request/response mapping.
- Business rules belong in services/use-cases, not in controllers, routes, or data-access code.
- Data-access/repository code MUST not contain business policy.
- Cross-cutting concerns (logging, auth, validation, caching) MUST be isolated via middleware/decorators/interceptors.
- Dependency direction MUST flow inward (infrastructure depends on domain contracts).

### IV. Testability and Test Standards
- New behavior MUST ship with tests.
- Unit tests validate business logic with isolated dependencies via fakes/mocks/stubs.
- Integration tests validate contracts between layers (API ↔ service ↔ persistence/external systems).
- End-to-end tests validate critical user journeys only.
- Tests MUST be deterministic, readable, and fast; flaky tests are release blockers.
- Minimum quality gate for merge: all tests pass in CI and no critical untested path for changed logic.

### V. Security, Reliability, and Observability by Default
- Follow OWASP ASVS-aligned secure coding practices for input validation, authentication, authorization, output encoding, and secrets handling.
- Sensitive data MUST never be logged.
- Public APIs MUST use versioning and explicit error contracts.
- Structured logging, metrics, and trace correlation IDs are required for production flows.
- Failures MUST be explicit and recoverable with meaningful error responses.

## Engineering Standards

- Code style and linting MUST be automated and enforced in CI.
- Pull requests MUST be small enough for focused review and include test evidence.
- Backward-incompatible changes require migration notes.
- Performance budgets (response latency, memory, query count) SHOULD be defined for user-facing endpoints.
- Accessibility for web UI MUST follow WCAG 2.1 AA baseline for new and modified screens.

## Development Workflow and Quality Gates

- Requirement clarity first: define acceptance criteria before implementation.
- Design first for non-trivial features: document responsibilities and boundaries.
- Implement in vertical slices with incremental commits.
- Mandatory PR checklist:
	- SOLID and KISS compliance verified
	- Responsibilities segregated across layers
	- Tests added/updated with clear scope
	- Security and error-handling considered
- Merge is blocked if any mandatory checklist item is unmet.

## Governance

- This constitution supersedes local style preferences and ad-hoc conventions.
- Any deviation must be documented in the PR with rationale and risk assessment.
- Amendments require team agreement and version update in this document.
- Reviewers are accountable for enforcing this constitution during code review.

**Version**: 1.0.0 | **Ratified**: 2026-03-06 | **Last Amended**: 2026-03-06
