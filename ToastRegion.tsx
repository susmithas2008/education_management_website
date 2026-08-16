import { CheckCircle2, Info, XCircle, X } from 'lucide-react'
import { usePortal } from '../context/PortalContext'

export default function ToastRegion() {
  const { toasts, dismissToast } = usePortal()
  return <div aria-live="polite" aria-label="Notifications" className="fixed right-4 top-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
    {toasts.map((toast) => {
      const Icon = toast.variant === 'success' ? CheckCircle2 : toast.variant === 'error' ? XCircle : Info
      const tint = toast.variant === 'success' ? 'text-emerald-600' : toast.variant === 'error' ? 'text-destructive' : 'text-primary'
      return <div key={toast.id} className="flex gap-3 rounded-xl border border-border bg-card p-4 shadow-lg"><Icon className={tint} size={20} /><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{toast.title}</p>{toast.description ? <p className="mt-0.5 text-sm text-muted-foreground">{toast.description}</p> : null}</div><button onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification" className="h-6 rounded p-1 text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><X size={16} /></button></div>
    })}
  </div>
}
