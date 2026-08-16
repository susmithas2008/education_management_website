# AI Education Portal

A responsive role-based education management platform for students, teachers, and admins with courses, attendance, assignments, exams, academic records, and AI-powered performance recommendations.

## Generated with GenMB

This project was generated using [GenMB](https://genmb.com) - AI-powered application builder.

### Original Prompt

> 🎯 PROJECT OVERVIEW
Build a complete **Education Management Portal** — a college/school website that manages students, teachers, courses, classes, assignments, attendance, examinations, and academic records, powered by an integrated **AI Engine** for performance analysis and recommendations.
Theme:*Deep maroon/crimson (#8B1E2D style) primary color, white cards, rounded corners, clean modern SaaS-style UI, fully responsive (mobile-first).
**User Roles:** Student, Teacher, Admin — with role-based login and dashboards.
🗺️ FULL NAVIGATION FLOW (build in this order)

HOME PAGE
 ├─ "Explore Courses" → COURSES PAGE
 ├─ Nav: Courses / Contact / Login
 │
COURSES PAGE
 └─ Click a course → COURSE DETAILS PAGE
 │
COURSE DETAILS PAGE
 └─ "Enroll Now" → (if not logged in) LOGIN/REGISTER → USER DASHBOARD
                  → (if logged in) USER DASHBOARD
 │
CONTACT PAGE (standalone, reachable from nav bar anywhere)

LOGIN / REGISTER PAGE
 ├─ Role: Student/Teacher → USER DASHBOARD
 └─ Role: Admin → ADMIN LOGIN → ADMIN DASHBOARD
 │
USER DASHBOARD (Student/Teacher)
 ├─ "My Courses" → COURSE DETAILS / CLASS PAGE
 ├─ "Attendance" → ATTENDANCE PAGE
 ├─ "My Assignments" → ASSIGNMENTS PAGE
 ├─ "Grades/Exams" → EXAMS & GRADES PAGE
 └─ "My Progress" → MY PROGRESS PAGE → pulls from AI ENGINE → PERFORMANCE REPORTS PAGE
 │
ADMIN DASHBOARD
 ├─ Manage Students → STUDENT MANAGEMENT PAGE
 ├─ Manage Teachers → TEACHER MANAGEMENT PAGE
 ├─ Manage Courses & Classes → COURSE/CLASS MANAGEMENT PAGE
 ├─ Manage Assignments → ASSIGNMENT MANAGEMENT PAGE
 ├─ Manage Exams & Grades → EXAM MANAGEMENT PAGE
 └─ View Reports & Analytics → REPORTS & INSIGHTS PAGE → PERFORMANCE REPORTS PAGE

ATTENDANCE + ASSIGNMENTS + EXAMS & GRADES (Academic Flow)
 → feed live data into → AI ENGINE
 → AI ENGINE output → REPORTS & INSIGHTS PAGE
 → → PERFORMANCE REPORTS & SUMMARY PAGE (final aggregator, accessible from both
     User Dashboard and Admin Dashboard)

## 📄 PAGE 1 — HOME PAGE (`/`)

**Purpose:** Public landing page, first impression.

**Sections:**
1. **Top Navbar** — Logo (left) | Links: Home, Courses, Contact | Login/Register button (right, maroon filled)
2. **Hero Banner** — Large heading ("Empowering Education with AI"), subtext, background gradient (maroon/white), CTA button **"Explore Courses"**
3. **Announcements Bar** — scrolling ticker or card strip for notices (e.g. "Admissions open", "New AI feature: Study Recommendations")
4. **Featured Courses** — 4–6 course cards (image, title, teacher name, "View Details" button)
5. **Top-Rated Courses** — carousel/grid, star ratings
6. **AI Study Tips Widget** — small card: "Get personalized AI tips" → prompts login
7. **Footer** — About, Quick Links, Contact info, social icons

**Navigation rules:**
- "Explore Courses" button → **Courses Page**
- Any course card "View Details" → **Course Details Page**
- Navbar "Login/Register" → **Login/Register Page**
- Navbar "Contact" → **Contact Page**

## 📄 PAGE 4 — CONTACT PAGE (`/contact`)

**Purpose:** Support & inquiries.

**Sections:**
1. Contact Info card (address, phone, email, map embed)
2. Contact Form (Name, Email, Subject, Message, Submit button)
3. FAQ accordion section
4. Support ticket / live chat widget (optional)

## 📄 PAGE 5 — LOGIN / REGISTER PAGE (`/login`)

**Purpose:** Authentication entry point for all roles.

**Sections:**
1. Tab toggle: **Login** | **Register**
2. **Register form:** Name, Email, Password, Role selector (Student / Teacher), Submit
3. **Login form:** Email, Password, "Forgot Password?" link, Submit
4. Small link at bottom: **"Admin Login →"** (separate secured entry)

**Navigation rules:**
- Student/Teacher login success → **User Dashboard**
- "Admin Login" link → **Admin Login Page**
- Register success → auto-login → **User Dashboard**

---

## 📄 PAGE 6 — ADMIN LOGIN PAGE (`/admin/login`)

**Purpose:** Secure separate access point for administrators.

**Sections:**
1. Admin Email + Password fields
2. "Secure Access" badge/notice
3. Submit button

**Navigation rules:**
- Successful login → **Admin Dashboard**
## 📄 PAGE 7 — USER DASHBOARD (`/dashboard`) — Student & Teacher view
**Purpose:** Central hub after login; content adapts based on role (Student vs Teacher).

## 📄 PAGE 8 — ATTENDANCE PAGE (`/attendance`)

**Purpose:** Attendance tracking (shared module — view differs by role).

**Student view:**
- Attendance percentage circular chart
- Calendar heatmap (present/absent days)
- Subject-wise attendance table

**Teacher view:**
- "Mark Attendance" — select class → checklist of students → Present/Absent toggle → Submit
- "View Attendance History" — filter by date/class
- Attendance Summary chart per class

**Navigation rules:**
- Data submitted here feeds into **AI Engine** (backend logic, no visible redirect)
- Back button → **User Dashboard**

---

## 📄 PAGE 9 — ASSIGNMENTS PAGE (`/assignments`)

**Purpose:** Assignment creation, submission, and tracking.

**Student view:**
- List of assignments (Course, Title, Due Date, Status: Pending/Submitted/Graded)
- "Submit Assignment" — file upload + text notes
- AI Feedback shown after submission (auto-generated comments on quality/completeness)

**Teacher view:**
- "Create Assignment" — title, description, due date, attach files, select class
- "View Submissions" — list of students, download files, grade + comment box

**Navigation rules:**
- Submissions feed into **AI Engine**
- Back button → **User Dashboard**

---

## 📄 PAGE 10 — EXAMS & GRADES PAGE (`/exams`)

**Purpose:** Examination management and grade viewing.

**Student view:**
- Upcoming exams schedule

**Navigation rules:**
- Exam/grade data feeds into **AI Engine**
- Back button → **User Dashboard**
📄 PAGE 11 — MY PROGRESS PAGE (`/progress`) — Student view
**Purpose:** Personalized academic performance dashboard.
**Sections:**
1. **Performance Overview** — line/bar chart of grades over time
2. **Weak Subjects** — flagged subjects (AI-detected), highlighted in red/orange
3. **Attendance summary** widget
4. **Improvement Tips** — AI-generated actionable suggestions
5. **AI Insights card** — plain-language summary ("You're improving in Math but need focus on Chemistry")
6. Button: **"Download Full Report"**
**Navigation rules:
- "Download Full Report" → **Performance Reports & Summary Page
📄 PAGE 12 — ADMIN DASHBOARD (`/admin/dashboard`)
Purpose:** Central control panel for administrators.Sections (Sidebar Navigation):**
- **Manage Students** → student list, add/edit/remove, view individual profiles
- **Manage Teachers** → teacher list, add/edit/remove, assign courses
- **Manage Courses & Classes** → create/edit courses, assign teachers, set schedules
- **Manage Assignments** → oversight view of all assignments across classes
- **Manage Exams & Grades** → oversight of all exams, grade approvalMANAGEMENT PAGE (`/admin/students`)
- Searchable/sortable table: Name, Roll No, Class, Attendance %, Status
- Add Student (modal form), Edit, Delete/Deactivat
📄 PAGE 14 — TEACHER MANAGEMENT PAGE (`/admin/teachers`)
 📄 PAGE 15 — COURSE & CLASS MANAGEMENT PAGE (`/admin/courses`)
📄 PAGE 16 — ASSIGNMENT MANAGEMENT PAGE (`/admin/assignments`)
📄 PAGE 17 — EXAM MANAGEMENT PAGE (`/admin/exams`)
📄 PAGE 18 — REPORTS & INSIGHTS PAGE (`/reports`)
- "View Full Report" / "Generate Summary" → **Performance Reports & Summary Page**
 📄 PAGE 19 — PERFORMANCE REPORTS & SUMMARY PAGE (`/reports/summary`)
4. **AI Recommendations** — specific next steps
5. **Download / Print Report** button (generates PDF)
Navigation rules:**
- "Download/Print Report" → triggers PDF export (client-side, using jsPDF or similar)
- Back button → returns to whichever dashboard the user came from (Student or Admin)
 🤖 AI ENGINE (Backend logic layer — not a visible page)
Runs continuously in the background, triggered whenever new data is submitted from Attendance, Assignments, or Exams & Grades:
 🛠️ TECHNICAL BUILD REQUIREMENTS
- **Frontend:** React (or Next.js), responsive/mobile-first, Tailwind CSS
- **Backend:** Node.js/Express or Supabase/Firebase — REST API or serverless functions
- **Database:** PostgreSQL/MySQL (or Firestore) — tables for Users, Courses, Classes, Attendance, Assignments, Exams, Grades, Reports
- **Auth:** Role-based authentication (Student / Teacher / Admin) with protected routes
- **AI Integration:** API call (e.g. Claude/OpenAI) to generate insights, recommendations, and risk analysis from academic data — pass structured JSON of student data, return structured JSON of insights
- **Charts:** Recharts or Chart.js for all performance/attendance visualizations
- **PDF Export:** jsPDF or server-side PDF generation for Performance Reports
- **File Uploads:** Assignment submission & exam materials (store in S3/Supabase Storage/Firebase Storage)
- **Notifications:** Email/in-app alerts for due dates, low attendance, new grades
- **Design:** Maroon (#8B1E2D) primary, white cards, rounded corners (12px+), soft shadows, clean sans-serif font (Inter/Poppins)
 ✅ FEATURE CHECKLIST
- Home Page with announcements, featured/top-rated courses
-  Courses Page with search & filters
-  Course Details Page with syllabus, teacher info, schedule, enroll
-  Contact Page with form, FAQ, support
-  Login/Register with role selection
-  Admin Login (separate secure entry)
-  User Dashboard (role-adaptive: Student/Teacher)
-  Attendance module (mark, view, summary)
-  Assignments module (create, submit, AI feedback)
-  Exams & Grades module (schedule, take, enter grades)
-  My Progress page (performance, weak subjects, AI insights)
-  Admin Dashboard with full management sidebar
-  Student/Teacher/Course/Assignment/Exam Management pages (CRUD)
-  Reports & Insights page (institution-wide analytics)
-  Performance Reports & Summary page (final report + PDF download)
-  AI Engine (performance analysis, at-risk detection, weak subject ID, recommendations)
-  Role-based authentication & protected routes
-  Responsive mobile-first design in maroon/white theme

## Getting Started

### Prerequisites

- Node.js 18+

### Running Locally

```bash
npm install
npm run dev
```

## Framework

This project uses **React-Ts**.

## Progressive Web App (PWA)

This app is PWA-enabled and can be installed on mobile devices!

### PWA Files Included

- `manifest.json` - App manifest for installability
- `service-worker.js` - Caching and offline support
- `offline.html` - Offline fallback page
- `install-prompt.js` - "Add to Home Screen" install banner

### Installing on Mobile

1. Open the deployed app in your mobile browser
2. A custom install banner will appear after 2 seconds
3. Tap "Install" to add the app to your home screen
4. On iOS: Tap the share button and select "Add to Home Screen" (iOS shows instructions)

### Testing PWA Locally

PWA features require HTTPS to work. For local testing:

```bash
# Option 1: Use a local HTTPS server
npx local-web-server --https

# Option 2: Use Chrome's DevTools
# Open DevTools > Application > Service Workers
# Check "Bypass for network" to test offline mode
```

## License

MIT
