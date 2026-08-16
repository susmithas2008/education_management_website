import { ArrowRight, Star, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Course } from '../data/portal'
import { Button } from './ui'

export default function CourseCard({ course, compact = false }: { course: Course; compact?: boolean }) {
  const navigate = useNavigate()
  return <article className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><img data-genmb-img={course.title} src={course.image} alt={`${course.title} course visual`} width="960" height="640" className={compact ? 'aspect-[16/8] w-full bg-muted object-cover' : 'aspect-[16/9] w-full bg-muted object-cover'} onError={(event) => { event.currentTarget.style.display = 'none' }} /><div className="p-5"><div className="flex items-center justify-between gap-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${course.color}`}>{course.category}</span><span className="flex items-center gap-1 text-sm font-semibold"><Star size={15} className="fill-amber-400 text-amber-400" />{course.rating}</span></div><h3 className="mt-4 text-lg font-bold leading-tight">{course.title}</h3><p className="mt-1 text-sm text-muted-foreground">{course.code} · {course.teacher}</p>{!compact ? <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground"><span className="flex items-center gap-1"><Users size={15} /> {course.students} learners</span><span>{course.level}</span></div> : null}<Button variant="outline" className="mt-5 w-full" onClick={() => navigate(`/courses/${course.id}`)}>View details <ArrowRight size={15} /></Button></div></article>
}
