import { Navigate, Outlet } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import type { Role } from '../data/portal'

export default function ProtectedRoute({ roles }: { roles?: Role[] }) {
  const { user, authLoading, role } = usePortal()
  if (authLoading) return <main className="flex min-h-screen items-center justify-center"><div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="animate-spin" size={18} /> Preparing your portal…</div></main>
  if (!user) return <Navigate to="/login" replace />
  if (roles && (!role || !roles.includes(role))) return <Navigate to={role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />
  return <Outlet />
}
