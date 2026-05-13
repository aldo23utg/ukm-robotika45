import { cn } from '@/lib/utils'

export function Button({ children, variant = 'primary', size = 'default', className, href, ...props }) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 cursor-pointer'

  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30',
    secondary: 'bg-white/[0.05] text-white border border-white/[0.1] hover:bg-white/[0.08] hover:border-white/[0.15]',
    ghost: 'text-surface-400 hover:text-white hover:bg-white/[0.05]',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    default: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const classes = cn(baseStyles, variants[variant], sizes[size], className)

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
