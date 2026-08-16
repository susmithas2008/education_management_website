import { ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Field, Input } from '../components/ui'
import { usePortal } from '../context/PortalContext'
import { usePageMeta } from '../hooks/usePageMeta'

export default function AdminLoginPage() {
  usePageMeta('Administrator Login | CampusWise', 'Secure CampusWise access for academic and administrative management.')
  const { setRole, notify } = usePortal()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [pending, setPending] = useState(false)
  const submit = async (event: React.FormEvent) => { event.preventDefault(); if (!form.email || !form.password) { notify('Enter admin credentials', 'error'); return }; setPending(true); try { const user = await window.genmb.auth.signInWithPassword(form.email, form.password); if (!user) throw new Error('No administrator session was created.'); setRole('admin'); notify('Secure access granted', 'success', 'Welcome to the administration center.'); navigate('/admin/dashboard') } catch (error) { notify('Admin sign-in failed', 'error', error instanceof Error ? error.message : 'Check your credentials and try again.') } finally { setPending(false) } }
  return <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#f5dce1,_transparent_42%),#fcfafb] px-4 py-10"><section className="w-full max-w-md rounded-2xl border border-border bg-card p-7 shadow-xl"><Link to="/" className="flex items-center gap-2 font-bold text-primary"><span className="rounded-lg bg-primary p-2 text-primary-foreground"><LockKeyhole size={19} /></span>CampusWise Admin</Link><div className="mt-8 rounded-xl border border-primary/15 bg-secondary p-4"><div className="flex gap-3"><ShieldCheck className="shrink-0 text-primary" size={21} /><div><h1 className="font-bold">Secure administrator access</h1><p className="mt-1 text-sm text-secondary-foreground">Use your authorized campus credentials to manage academic operations.</p></div></div></div><form className="mt-7 space-y-5" onSubmit={submit}><Field label="Admin email"><Input aria-label="Admin email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></Field><Field label="Password"><Input aria-label="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></Field><Button type="submit" className="w-full" loading={pending}>Secure access <ArrowRight size={16} /></Button></form><p className="mt-6 text-center text-sm text-muted-foreground"><Link to="/login" className="font-semibold text-primary hover:underline">Return to standard login</Link></p></section></main>
}
