import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function SectionHeading({ badge, title, description, className, align = 'center' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={cn(
        'mb-16',
        align === 'center' && 'text-center mx-auto max-w-2xl',
        align === 'left' && 'max-w-2xl',
        className
      )}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase bg-primary-500/10 text-primary-400 border border-primary-500/20 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-3">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-surface-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  )
}
