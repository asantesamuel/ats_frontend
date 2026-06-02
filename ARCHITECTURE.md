# Aihrly Frontend MVP Architecture

## Architecture Philosophy

The MVP is organized around deep feature modules. Each module exposes a small interface and hides routing, HTTP, validation, and UI implementation details that other modules do not need to know. The first release supports only the core path:

Team member creates a job -> candidate applies -> team member reviews application -> team member moves the application stage.

## Technology Stack

- TypeScript
- React
- Vite
- TanStack Query
- React Router
- React Hook Form
- Zod
- Tailwind CSS
- Vitest and React Testing Library
- Playwright later for end-to-end tests

## Major Modules

### app

Single Responsibility: Own application composition: providers, router creation, and top-level shell.

Public Interface:
- `App`
- `AppRouter`
- `queryClient`

What it hides:
- Router implementation
- Provider ordering
- Query client defaults
- Page layout composition

### shared/api

Single Responsibility: Own HTTP mechanics for all backend calls.

Public Interface:
- `apiRequest<T>(path, options)`
- `ApiError`
- `ProblemDetails`

What it hides:
- Base URL resolution
- JSON serialization and parsing
- Problem response parsing
- Normalized error creation
- Team member header injection hook point

Warning: This module must not know about jobs, applications, pages, or React components. If feature-specific endpoint logic appears here, it becomes shallow and coupled.

### shared/components

Single Responsibility: Own generic UI primitives used across feature modules.

Public Interface:
- `Button`
- `Input`
- `Textarea`
- `Select`
- `ProblemErrorAlert`
- `PageState`

What it hides:
- Styling classes
- Accessible control structure
- Loading, empty, and error presentation details

Warning: Avoid placing feature-specific labels or business rules in shared components.

### features/team-members

Single Responsibility: Own development-phase team member identity selection.

Public Interface:
- `TEAM_MEMBERS`
- `useSelectedTeamMember()`
- `TeamMemberSelector`
- `getSelectedTeamMemberId()`

What it hides:
- Seeded team member IDs
- Local storage key
- Selection persistence

### features/jobs

Single Responsibility: Own job browsing, job detail, job creation, and job data access.

Public Interface:
- `jobsApi`
- `JobListPage`
- `JobDetailPage`
- `CreateJobPage`
- Job types

What it hides:
- `/api/jobs` endpoint paths
- Job form validation schema
- Query keys for job data
- Candidate versus team page layout for jobs

### features/applications

Single Responsibility: Own application submission, private application list, applicant profile, and stage movement.

Public Interface:
- `applicationsApi`
- `ApplicationFormPage`
- `ApplicationSubmittedPage`
- `JobApplicationsPage`
- `ApplicantProfilePage`
- Application types

What it hides:
- Application endpoint paths
- Application form validation schema
- Valid stage transition table
- Stage movement request details
- Query invalidation after application mutations

Warning: This module must not expose raw stage transition rules to pages outside the feature. Other modules should ask the feature UI/API to do application work.

### shared/utils

Single Responsibility: Own tiny framework-independent helpers.

Public Interface:
- Utility functions only when reused in at least two places

What it hides:
- Nothing substantial; this module should stay small.

Warning: A large utils folder is a design smell. Promote cohesive logic into feature modules instead.

## Dependency Graph

```text
main
  -> app

app
  -> app/router
  -> app/providers
  -> shared/components
  -> features/jobs
  -> features/applications
  -> features/team-members

features/jobs
  -> shared/api
  -> shared/components
  -> features/team-members

features/applications
  -> shared/api
  -> shared/components
  -> features/jobs/types
  -> features/team-members

features/team-members
  -> shared/components

shared/api
  -> features/team-members/state

shared/components
  -> no feature dependencies
```

Circular dependencies: none.

Risk note: `shared/api -> features/team-members/state` is a deliberate dependency for the development-only header injection requirement. If full authentication arrives, move identity concerns behind an `auth` boundary so `shared/api` depends on an auth provider interface rather than a team-member feature.

## Deployment Feasibility

The frontend builds to static assets with Vite. In production, run:

```text
npm run build
```

Then deploy the generated `dist/` directory to any static host: Azure Static Web Apps, Netlify, Vercel, S3/CloudFront, Nginx, or the ASP.NET Core backend as static files. During local Vite development, API requests use same-origin `/api` paths and Vite proxies them to `http://localhost:1141`, avoiding browser CORS preflight failures. The frontend needs a production API base URL supplied through:

```text
VITE_API_BASE_URL=https://your-api-host
```

The backend must allow the production frontend origin through CORS and continue accepting the `X-Team-Member-Id` development header until real authentication replaces it.

## Highest Architectural Risks

### 1. Development Team Selector Hardens Into Real Auth

Risk: Seeded IDs are useful for MVP, but unsafe if treated as production authorization.

Mitigation: Keep team selection isolated in `features/team-members`; replace it later with an auth module without touching feature APIs.

### 2. Shared API Client Becomes A God Module

Risk: Endpoint-specific logic in `shared/api` would create tight coupling and shallow feature modules.

Mitigation: Keep `shared/api` limited to transport, headers, and normalized errors. Endpoint paths and response types stay inside feature API modules.

### 3. Applicant Profile Becomes A Monolith

Risk: Profile header, list, stage controls, notes, scores, and history can collapse into one large component.

Mitigation: MVP includes only profile header and stage transition panel. Deferred panels must be added as separate components with their own data boundaries.
