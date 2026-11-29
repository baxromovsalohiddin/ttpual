import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function Section({ children, className, id, tone = 'white' }: { children: ReactNode; className?: string; id?: string; tone?: 'white' | 'muted' | 'navy' }) {
  return (
    <section
      id={id}
      className={cn(
        'py-16 sm:py-24',
        tone === 'muted' && 'bg-navy-50',
        tone === 'navy' && 'bg-navy-900 text-white',
        className,
      )}
    >
      <div className="container-site">{children}</div>
    </section>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  action,
  tone = 'light',
  className,
}: {
  eyebrow?: string
  title: string
  lead?: string
  action?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <div className={cn('mb-10 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && (
          <p className={cn('mb-3 text-xs font-semibold tracking-[0.18em] uppercase', tone === 'dark' ? 'text-accent-400' : 'text-accent-600')}>
            {eyebrow}
          </p>
        )}
        <h2 className={cn('text-3xl leading-tight font-semibold sm:text-4xl', tone === 'dark' && 'text-white')}>{title}</h2>
        {lead && <p className={cn('mt-4 text-lg leading-relaxed', tone === 'dark' ? 'text-navy-200' : 'text-slate-600')}>{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
