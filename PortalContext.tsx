import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Assignment, Course, Exam, Role, Student, Teacher } from '../data/portal'
import { courses, sampleAssignments, sampleExams, sampleStudents, sampleTeachers } from '../data/portal'
import type { GenMBUser } from '../types/genmb'

export type ToastItem = { id: number; title: string; description?: string; variant: 'success' | 'error' | 'info' }
type Profile = { role: Role; enrolledCourseIds: string[] }
type PortalContextValue = {
  user: GenMBUser | null
  authLoading: boolean
  role: Role | null
  courses: Course[]
  assignments: Assignment[]
  students: Student[]
  teachers: Teacher[]
  exams: Exam[]
  attendance: number
  toasts: ToastItem[]
  setRole: (role: Role) => void
  enroll: (courseId: string) => void
  updateAssignments: (next: Assignment[]) => void
  updateStudents: (next: Student[]) => void
  updateTeachers: (next: Teacher[]) => void
  updateCourses: (next: Course[]) => void
  updateExams: (next: Exam[]) => void
  setAttendance: (value: number) => void
  notify: (title: string, variant?: ToastItem['variant'], description?: string) => void
  dismissToast: (id: number) => void
  profile: Profile
}

const PortalContext = createContext<PortalContextValue | null>(null)
const STORAGE = 'campuswise-portal-data'

function getSavedData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE) || '{}') as Partial<{ assignments: Assignment[]; students: Student[]; teachers: Teacher[]; courses: Course[]; exams: Exam[]; attendance: number; profiles: Record<string, Profile> }>
  } catch {
    return {}
  }
}

export function PortalProvider({ children }: { children: ReactNode }) {
  const saved = getSavedData()
  const [user, setUser] = useState<GenMBUser | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [assignments, setAssignments] = useState<Assignment[]>(saved.assignments || sampleAssignments)
  const [students, setStudents] = useState<Student[]>(saved.students || sampleStudents)
  const [teachers, setTeachers] = useState<Teacher[]>(saved.teachers || sampleTeachers)
  const [courseList, setCourseList] = useState<Course[]>(saved.courses || courses)
  const [exams, setExams] = useState<Exam[]>(saved.exams || sampleExams)
  const [attendance, setAttendanceState] = useState(saved.attendance || 91)
  const [profiles, setProfiles] = useState<Record<string, Profile>>(saved.profiles || {})
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(() => {
    let active = true
    const boot = async () => {
      try {
        await window.genmb.auth.ready()
        if (active) setUser(window.genmb.auth.getUser())
      } catch {
        if (active) setUser(null)
      } finally {
        if (active) setAuthLoading(false)
      }
    }
    void boot()
    return window.genmb.auth.onAuthStateChange((nextUser) => {
      if (active) setUser(nextUser)
    })
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify({ assignments, students, teachers, courses: courseList, exams, attendance, profiles }))
    } catch {
      // Storage persistence is best effort; page state remains usable.
    }
  }, [assignments, students, teachers, courseList, exams, attendance, profiles])

  const profile: Profile = user ? profiles[user.id] || { role: 'student', enrolledCourseIds: [] } : { role: 'student', enrolledCourseIds: [] }
  const role = user ? profile.role : null

  const notify = (title: string, variant: ToastItem['variant'] = 'success', description?: string) => {
    const id = Date.now() + Math.round(Math.random() * 1000)
    setToasts((current) => [...current, { id, title, description, variant }])
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 5000)
  }

  const updateProfile = (next: Profile) => {
    if (!user) return
    setProfiles((current) => ({ ...current, [user.id]: next }))
  }

  const value = useMemo<PortalContextValue>(() => ({
    user, authLoading, role, courses: courseList, assignments, students, teachers, exams, attendance, toasts, profile,
    setRole: (nextRole) => updateProfile({ ...profile, role: nextRole }),
    enroll: (courseId) => { if (!profile.enrolledCourseIds.includes(courseId)) updateProfile({ ...profile, enrolledCourseIds: [...profile.enrolledCourseIds, courseId] }) },
    updateAssignments: setAssignments, updateStudents: setStudents, updateTeachers: setTeachers, updateCourses: setCourseList, updateExams: setExams,
    setAttendance: setAttendanceState, notify, dismissToast: (id) => setToasts((current) => current.filter((toast) => toast.id !== id)),
  }), [user, authLoading, role, courseList, assignments, students, teachers, exams, attendance, toasts, profile])

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>
}

export function usePortal() {
  const context = useContext(PortalContext)
  if (!context) throw new Error('usePortal must be used within PortalProvider')
  return context
}
