import { BookOpen, ClipboardCheck, FileText, GraduationCap, LayoutDashboard, LogOut, Menu, ShieldCheck, UsersRound, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { usePortal } from '../context/PortalContext'

const learnerLinks = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard }, { to: '/attendance', label: 'Attendance', icon: ClipboardCheck }, { to: '/assignments', label: 'Assignments', icon: FileText }, { to: '/exams', label: 'Exams & grades', icon: BookOpen }, { to: '/progress', label: 'My progress', icon: GraduationCap },
]
const adminLinks = [
  { to: '/admin/dashboard', label: 'Admin overview', icon: LayoutDashboard }, { to: '/admin/students', label: 'Students', icon: UsersRound }, { to: '/admin/teachers', label: 'Teachers', icon: GraduationCap }, { to: '/admin/courses', label: 'Courses & classes', icon: BookOpen }, { to: '/admin/assignments', label: 'Assignments', icon: FileText }, { to: '/admin/exams', label: 'Exams & grades', icon: ClipboardCheck }, { to: '/reports', label: 'Reports & insights', icon: ShieldCheck },
]
export default function PortalLayout({ children }: { children: ReactNode }) {
  const { user, role, notify } = usePortal()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const links = role === 'admin' ? adminLinks : learnerLinks
  const signOut = async () => { try { await window.genmb.auth.signOut(); notify('Signed out', 'success', 'Your session has ended securely.'); navigate('/') } catch (error) { notify('Unable to sign out', 'error', error instanceof Error ? error.message : 'Please try again.') } }
  const nav = <nav aria-label="Portal navigation" className="space-y-1">{links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setOpen(false)} end={to.endsWith('dashboard')} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isActive ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-accent hover:text-foreground'}`}><Icon size={18} />{label}</NavLink>)}</nav>
  return <div className="min-h-screen bg-muted/35"><header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4 md:hidden"><Link to="/" className="flex items-center gap-2 font-bold text-primary"><GraduationCap size={21} /> CampusWise</Link><button aria-label={open ? 'Close portal menu' : 'Open portal menu'} onClick={() => setOpen((value) => !value)} className="rounded-md p-2 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{open ? <X size={21} /> : <Menu size={21} />}</button></header><aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-border bg-card p-4 transition-transform md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}><Link to="/" className="flex items-center gap-2 px-2 py-2 text-xl font-black text-primary"><span className="rounded-lg bg-primary p-1.5 text-primary-foreground"><GraduationCap size={19} /></span>CampusWise</Link><div className="mt-8">{nav}</div><div className="mt-auto rounded-xl bg-muted p-3"><p className="truncate text-sm font-bold">{user?.name || 'Campus member'}</p><p className="mt-0.5 truncate text-xs capitalize text-muted-foreground">{role} portal · {user?.email}</p><button onClick={signOut} className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-muted-foreground hover:bg-card hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><LogOut size={16} /> Sign out</button></div></aside>{open ? <button aria-label="Close portal menu overlay" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-foreground/30 md:hidden" /> : null}<main className="md:ml-72">{children}</main></div>
}
