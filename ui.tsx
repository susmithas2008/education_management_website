import { forwardRef, useEffect, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'
import { Loader2, X } from 'lucide-react'
import { cn } from '../lib/utils'

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'ghost' | 'secondary' | 'danger'; loading?: boolean }>(({ className, variant = 'default', loading, children, disabled, ...props }, ref) => (
  <button ref={ref} disabled={disabled || loading} className={cn('inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50', {
    'bg-primary text-primary-foreground shadow-sm hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md': variant === 'default',
    'border border-border bg-card text-foreground hover:-translate-y-0.5 hover:bg-accent hover:shadow-sm': variant === 'outline',
    'text-muted-foreground hover:bg-accent hover:text-foreground': variant === 'ghost',
    'bg-secondary text-secondary-foreground hover:-translate-y-0.5 hover:bg-secondary/80': variant === 'secondary',
    'bg-destructive text-destructive-foreground hover:-translate-y-0.5 hover:bg-destructive/90': variant === 'danger',
  }, className)} {...props}>
    {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
    <span>{children}</span>
  </button>
))
Button.displayName = 'Button'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => <input ref={ref} className={cn('min-h-11 w-full rounded-lg border border-input bg-card px-3 py-2 text-sm outline-none transition placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50', className)} {...props} />)
Input.displayName = 'Input'

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium text-foreground">{label}</label>{children}{error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}</div>
}

export function Dialog({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  const dialogRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const prior = document.activeElement as HTMLElement | null
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    window.setTimeout(() => dialogRef.current?.focus(), 0)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); prior?.focus() }
  }, [open, onClose])
  if (!open) return null
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onMouseDown={onClose}>
    <div className="absolute inset-0 bg-foreground/40 backdrop-blur-[1px]" />
    <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onMouseDown={(event) => event.stopPropagation()} className="relative w-full max-w-lg animate-in rounded-xl border border-border bg-card p-6 shadow-xl outline-none">
      <div className="mb-5 flex items-center justify-between gap-4"><h2 id="dialog-title" className="text-xl font-bold">{title}</h2><button onClick={onClose} aria-label="Close dialog" className="rounded-md p-1 text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><X size={20} /></button></div>
      {children}
    </div>
  </div>
}

export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description: string; action?: ReactNode }) {
  return <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center"><div className="mb-4 rounded-full bg-muted p-3 text-muted-foreground">{icon}</div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>{action ? <div className="mt-5">{action}</div> : null}</div>
}
