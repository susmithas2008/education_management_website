# CampusWise Education Management Portal
A responsive, role-based education portal for learners, teachers, and administrators, with course discovery, academic operations, progress insights, and client-side reporting.

## Masterplan
- Give prospective learners a polished public course catalogue and a direct path into the CampusWise portal.
- Provide students with a focused academic workspace for attendance, assignments, exams, enrolment, and progress.
- Provide teachers with role-adaptive workflows for marking attendance, creating assignments, and reviewing student work.
- Provide administrators with centralized CRUD-style management for people, courses, assignments, exams, and institution-level insights.
- Demonstrate AI-informed academic recommendations and at-risk indicators using the portal’s current client-side academic data.

## Tech Stack & Architecture
- **Frontend:** React + TypeScript, bootstrapped with Vite.
- **Routing:** `react-router-dom` using `HashRouter` in `src/main.tsx`. URLs render as `#/courses`, `#/dashboard`, etc.; do not replace with browser routing without deployment rewrite support.
- **Styling:** Tailwind utility classes, global design tokens/utilities in `src/styles/main.css`, with `clsx` + `tailwind-merge` through `cn()` in `src/lib/utils.ts`.
- **Icons:** `lucide-react`.
- **Authentication:** injected GenMB Auth SDK exposed globally as `window.genmb.auth`. It supports email/password authentication, signup verification, magic links, Google sign-in, password reset, session restoration, and sign-out.
- **Persistence:** no application backend/database currently exists. Portal records are initialized from `src/data/portal.ts` and persisted in browser `localStorage` under `campuswise-portal-data`.
- **State management:** `PortalProvider` in `src/context/PortalContext.tsx` owns authentication state, role profiles, academic datasets, attendance, toast notifications, and update functions.
- **Layout split:**
  - `SiteLayout.tsx` is for public marketing pages.
  - `PortalLayout.tsx` is for authenticated student, teacher, and admin areas.
  - `ProtectedRoute.tsx` enforces authentication and role restrictions.
- **Page metadata:** each page should use `usePageMeta()` from `src/hooks/usePageMeta.ts` to update document title and description.

### Important current-state limitations
- Course, student, teacher, assignment, exam, attendance, enrolment, and role changes are **browser-local demo data**, not shared across users.
- The AI insights/reporting experience is presentation/client-data driven; there is no Claude/OpenAI request, server-side AI engine, or structured AI API yet.
- There is no custom REST API surface to document.
- Admin role assignment currently happens client-side after a successful `/admin/login` password login via `setRole('admin')`; it is not server-authorized. Do not treat this as production-grade admin security.

## File Structure
```text
index.html                         # App shell, SEO defaults, injected GenMB capability SDKs.
package.json                       # Vite/React project dependencies and scripts.
vite.config.ts                     # Vite build configuration.

src/main.tsx                       # React entry point; HashRouter + PortalProvider setup.
src/App.tsx                        # Complete route table and route protection boundaries.

src/context/PortalContext.tsx      # Central auth, role, localStorage persistence, portal data, toasts.
src/data/portal.ts                 # Types plus seeded courses, assignments, students, teachers, and exams.
src/types/genmb.d.ts               # Type declarations for injected window.genmb SDK.

src/components/SiteLayout.tsx      # Public navbar, responsive mobile menu, footer.
src/components/PortalLayout.tsx    # Authenticated sidebar/mobile drawer and sign-out action.
src/components/ProtectedRoute.tsx  # Auth/role guard using PortalContext.
src/components/CourseCard.tsx      # Reusable public/course catalogue card.
src/components/ToastRegion.tsx     # Global accessible toast renderer.
src/components/ui.tsx              # Shared Button, Input, Field, Dialog, and EmptyState primitives.

src/pages/HomePage.tsx             # Public landing page and course discovery entry point.
src/pages/CoursesPage.tsx          # Searchable/filterable course catalogue.
src/pages/CourseDetailsPage.tsx    # Individual course information and enrollment flow.
src/pages/ContactPage.tsx          # Contact/support and FAQ experience.
src/pages/AuthPage.tsx             # Student/teacher login, registration, recovery/auth flows.
src/pages/AdminLoginPage.tsx       # Separate administrator login screen.
src/pages/DashboardPage.tsx        # Student/teacher adaptive portal overview.
src/pages/AttendancePage.tsx       # Student attendance view and teacher marking workflow.
src/pages/AssignmentsPage.tsx      # Student submissions and teacher assignment management.
src/pages/ExamsPage.tsx            # Exam schedules, grades, and related role-specific views.
src/pages/ProgressPage.tsx         # Student performance, weak-subject, and recommendation view.
src/pages/AdminDashboardPage.tsx   # Administrator overview and operational entry points.
src/pages/ManagementPage.tsx       # Shared admin management page for /admin/:kind resources.
src/pages/ReportsPage.tsx          # Admin reports and institution-level insights.
src/pages/ReportSummaryPage.tsx    # Shared detailed performance report / print-summary destination.

src/hooks/usePageMeta.ts           # Page title/description hook.
src/lib/utils.ts                   # cn(), metadata setter, and date formatter.
src/styles/main.css                # Tailwind layers/theme variables/global styles.
```

## Key Features

### Public course discovery
- `/` presents CampusWise, announcements, highlighted courses, AI-study messaging, and primary navigation.
- `/courses` exposes the course catalogue using seeded `Course` records from `src/data/portal.ts`.
- `/courses/:id` renders a course by stable string ID, such as `data-science`.
- Course cards use external seeded Picsum images. `CourseCard.tsx` hides a failed image rather than showing a broken-image state.
- Enrollment is stored in the active user’s `profile.enrolledCourseIds` array through `PortalContext.enroll()`.

### Authentication and roles
- Standard auth is at `/login`; admin access is at `/admin/login`.
- Roles are exactly: `student`, `teacher`, and `admin` (`Role` in `src/data/portal.ts`).
- Role is stored per GenMB user ID in local storage as a `Profile`.
- `ProtectedRoute` behavior:
  - unauthenticated users are redirected to `/login`;
  - authenticated users with the wrong role are redirected to their appropriate dashboard;
  - `/reports/summary` requires authentication but is intentionally accessible to any authenticated role.

### Learner and teacher portal
- `/dashboard` adapts content based on the current `role`.
- `/attendance` supports student attendance metrics and teacher attendance-management workflows.
- `/assignments` supports assignment status tracking, creation/review workflows, and local assignment updates.
- `/exams` displays exam/grade data from `Exam` records.
- `/progress` is student-facing and presents performance trends, attendance context, weak-subject indicators, and recommendation content.
- Assignment, attendance, and exam interactions should update `PortalContext` state rather than isolated component-only state when they affect later dashboards/reports.

### Administration
- `/admin/dashboard` is the admin landing page.
- `/admin/:kind` is intentionally consolidated in `ManagementPage.tsx`; valid navigation targets are:
  - `/admin/students`
  - `/admin/teachers`
  - `/admin/courses`
  - `/admin/assignments`
  - `/admin/exams`
- Management data uses the `Student`, `Teacher`, `Course`, `Assignment`, and `Exam` types in `src/data/portal.ts`.
- Admin edits must use `updateStudents`, `updateTeachers`, `updateCourses`, `updateAssignments`, or `updateExams` so local persistence and dependent screens remain in sync.

### Reports and recommendations
- `/reports` provides admin-facing reports and insights.
- `/reports/summary` is the final report destination shared by student/admin flows.
- Report calculations and recommendation copy must be treated as demo/client-side insights until a real analytics and AI service is added.
- If adding real AI, submit minimized structured academic data to a secure server-side endpoint; never call an LLM directly from the browser with credentials or sensitive student data.

### Notifications
- Use `notify(title, variant, description)` from `usePortal()` for success/error/information feedback.
- `ToastRegion.tsx` automatically dismisses toasts after five seconds and is mounted once in `App.tsx`.

## Design Guidelines
- **Brand:** CampusWise uses a deep maroon/crimson primary palette, centered on `#8B1E2D`-style primary styling, supported by warm rose-tinted backgrounds and white cards.
- **Visual language:** modern academic SaaS UI—rounded cards (`rounded-xl`/`rounded-2xl`), restrained borders, soft shadows, clear data hierarchy, and low-motion hover elevation.
- **Typography:** clean sans-serif system/Tailwind typography with strong headings and readable small metadata.
- **Components:** prefer shared primitives in `src/components/ui.tsx`; they provide consistent focus rings, loading behavior, disabled states, rounded geometry, and button variants.
- **Responsive behavior:**
  - Public navigation collapses into a mobile menu below `md`.
  - The portal sidebar becomes a mobile drawer below `md`.
  - Public page containers generally use `max-w-7xl` with responsive horizontal padding.
  - Tables and dense admin views must remain usable on narrow screens; use stacked cards, horizontal overflow, or condensed columns as appropriate.
- **Accessibility:** preserve existing visible focus styles, semantic labels, `aria-live` notifications, dialog semantics, Escape-to-close behavior, and descriptive icon-button labels.

## App Flow
1. A visitor lands on `/`, explores featured courses, then navigates to `/courses` or a specific `/courses/:id`.
2. Selecting enrollment while unauthenticated should route the visitor to `/login`; after login, return or route them into the learner portal as implemented by the page flow.
3. Student and teacher users authenticate through `/login`, receive a locally stored role profile, and enter `/dashboard`.
4. Students navigate through attendance, assignments, exams, progress, and the authenticated report summary.
5. Teachers use the same learner portal shell but receive teacher-specific controls for attendance and assignment workflows.
6. Administrators authenticate via `/admin/login`, are assigned the local `admin` role, and enter `/admin/dashboard`.
7. Admin sidebar links use `ManagementPage.tsx` for resource management and `/reports` for analytics.
8. Sign-out always calls `window.genmb.auth.signOut()`, shows a toast, and returns the user to `/`.

### Edge cases
- Unknown routes redirect to `/`.
- Unknown course IDs should be handled gracefully in `CourseDetailsPage.tsx` rather than assuming data exists.
- `localStorage` parsing/persistence is best-effort; `PortalContext` falls back to seed data if saved data is invalid or unavailable.
- Do not use `saved.attendance || 91` for a future attendance value where `0` is valid; this current fallback pattern would replace zero with `91`.

## Conventions
- Use TypeScript types from `src/data/portal.ts`; extend those types before adding fields to management or report UI.
- Keep role checks explicit: `role === 'student'`, `role === 'teacher'`, or `role === 'admin'`.
- Use `PortalLayout` for protected portal pages and `SiteLayout` for public pages. Follow the existing page pattern rather than duplicating nav or footer markup.
- Use `Button`, `Input`, `Field`, `Dialog`, and `EmptyState` before creating page-local alternatives.
- Use `cn()` for conditional Tailwind class composition; do not manually concatenate complex class strings.
- IDs are stable string IDs, not numeric database IDs. Preserve existing IDs because course detail routes and local profiles depend on them.
- Date-only strings use `YYYY-MM-DD`; format them with `formatDate()` from `src/lib/utils.ts` to avoid timezone shifts.
- Add a new protected page by:
  1. creating `src/pages/NewPage.tsx`;
  2. adding `usePageMeta()`;
  3. wrapping content in the appropriate layout;
  4. registering its route in `src/App.tsx` under the correct `ProtectedRoute`;
  5. adding navigation in `PortalLayout.tsx` if it is a primary destination;
  6. storing shared mutations through `PortalContext`, not component state alone.

## Platform (GenMB)

This app is built and hosted on GenMB.

**Runtime:** Browser sandbox (iframe) or Cloud Run. No Node.js server — all code runs client-side unless `backend/` exists.

**Dependencies:** CDN-only (esm.sh, cdn.tailwindcss.com, unpkg). Use ES module imports with full CDN URLs. No `npm install` at runtime.

**Entry point:** `index.html` must include all CDN script tags. Tailwind via CDN with inline config.

**Built-in services (relative API paths only, never hardcode domains):**
- `/api/ai/completion` — AI proxy | `/api/data/{appId}/*` — PostgreSQL (DataConnect SDK)
- `/api/storage/{appId}/*` — File uploads (GCS) | `/api/auth/google/*` — Google OAuth
- `/api/contact/submit` — Contact form | SDKs: `window.genmb.db`, `.storage`, `.auth`

**File structure:** `index.html` (entry), `src/` (source), `styles/` (CSS), `backend/` (optional FastAPI), `CLAUDE.md` (this file).

**Cannot:** Install npm packages at runtime, access filesystem, make direct server-side calls from frontend, modify infra.
