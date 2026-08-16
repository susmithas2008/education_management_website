import { Navigate, Route, Routes } from 'react-router-dom'
import ToastRegion from './components/ToastRegion'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import CoursesPage from './pages/CoursesPage'
import CourseDetailsPage from './pages/CourseDetailsPage'
import ContactPage from './pages/ContactPage'
import AuthPage from './pages/AuthPage'
import AdminLoginPage from './pages/AdminLoginPage'
import DashboardPage from './pages/DashboardPage'
import AttendancePage from './pages/AttendancePage'
import AssignmentsPage from './pages/AssignmentsPage'
import ExamsPage from './pages/ExamsPage'
import ProgressPage from './pages/ProgressPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import ManagementPage from './pages/ManagementPage'
import ReportsPage from './pages/ReportsPage'
import ReportSummaryPage from './pages/ReportSummaryPage'

export default function App() {
  return <><Routes><Route path="/" element={<HomePage />} /><Route path="/courses" element={<CoursesPage />} /><Route path="/courses/:id" element={<CourseDetailsPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="/login" element={<AuthPage />} /><Route path="/admin/login" element={<AdminLoginPage />} /><Route element={<ProtectedRoute />}><Route path="/reports/summary" element={<ReportSummaryPage />} /></Route><Route element={<ProtectedRoute roles={['student', 'teacher']} />}><Route path="/dashboard" element={<DashboardPage />} /><Route path="/attendance" element={<AttendancePage />} /><Route path="/assignments" element={<AssignmentsPage />} /><Route path="/exams" element={<ExamsPage />} /><Route path="/progress" element={<ProgressPage />} /></Route><Route element={<ProtectedRoute roles={['admin']} />}><Route path="/admin/dashboard" element={<AdminDashboardPage />} /><Route path="/admin/:kind" element={<ManagementPage />} /><Route path="/reports" element={<ReportsPage />} /></Route><Route path="*" element={<Navigate to="/" replace />} /></Routes><ToastRegion /></>
}
