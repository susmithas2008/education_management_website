import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, Star, Users } from 'lucide-react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import SiteLayout from '../components/SiteLayout'
import { Button } from '../components/ui'
import { usePortal } from '../context/PortalContext'
import { usePageMeta } from '../hooks/usePageMeta'

export default function CourseDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { courses, user, enroll, profile, notify } = usePortal()
  const course = courses.find((item) => item.id === id)
  usePageMeta(course ? `${course.title} | CampusWise` : 'Course not found | CampusWise', 'Review the course syllabus, schedule, and instructor details at CampusWise.')
  if (!course) return <Navigate to="/courses" replace />
  const enrolled = profile.enrolledCourseIds.includes(course.id)
  const handleEnroll = () => {
    if (!user) { navigate('/login', { state: { courseId: course.id } }); return }
    try { enroll(course.id); notify(enrolled ? 'Course already in your learning plan' : 'Course added to your learning plan', 'success', enrolled ? 'Open your portal to view the class.' : `${course.title} is now listed in My Courses.`); navigate('/dashboard') } catch { notify('Unable to enroll right now', 'error', 'Please try again.') }
  }
  return <SiteLayout><main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"><Button variant="ghost" onClick={() => navigate('/courses')}><ArrowLeft size={16} /> Back to courses</Button><div className="mt-5 grid gap-8 lg:grid-cols-[1.25fr_.75fr]"><section><img data-genmb-img={course.title} src={course.image} alt={`${course.title} classroom visual`} width="960" height="640" className="aspect-[16/8] w-full rounded-2xl bg-muted object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} /><div className="mt-7 flex flex-wrap items-center gap-3"><span className={`rounded-full px-3 py-1 text-sm font-semibold ${course.color}`}>{course.category}</span><span className="flex items-center gap-1 text-sm font-semibold"><Star size={16} className="fill-amber-400 text-amber-400" /> {course.rating} learner rating</span></div><h1 className="mt-4 text-4xl font-black tracking-tight">{course.title}</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{course.description}</p><div className="mt-8"><h2 className="text-2xl font-bold">What you’ll learn</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2">{course.modules.map((module) => <li key={module} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-sm font-medium"><CheckCircle2 size={18} className="shrink-0 text-primary" />{module}</li>)}</ul></div></section><aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-sm"><h2 className="text-xl font-bold">Course overview</h2><dl className="mt-5 grid gap-4 text-sm"><div className="flex gap-3"><Users className="text-primary" size={18} /><div><dt className="font-semibold">Instructor</dt><dd className="mt-0.5 text-muted-foreground">{course.teacher}</dd></div></div><div className="flex gap-3"><CalendarDays className="text-primary" size={18} /><div><dt className="font-semibold">Schedule</dt><dd className="mt-0.5 text-muted-foreground">{course.schedule}</dd></div></div><div className="flex gap-3"><Clock3 className="text-primary" size={18} /><div><dt className="font-semibold">Level</dt><dd className="mt-0.5 text-muted-foreground">{course.level} · {course.code}</dd></div></div></dl><Button className="mt-7 w-full" onClick={handleEnroll}>{enrolled ? 'Open learning plan' : 'Enroll now'}</Button><p className="mt-3 text-center text-xs text-muted-foreground">Your enrollment is saved to this browser profile.</p></aside></div></main></SiteLayout>
}
