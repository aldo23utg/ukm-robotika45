import { cn } from '@/lib/utils'

export function Badge({ children, variant = 'default', className }) {
  const variants = {
    default: 'bg-white/[0.05] text-surface-300 border-white/[0.08]',
    primary: 'bg-primary-500/10 text-primary-400 border-primary-500/20',
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
