import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function Badge({ children, tone = 'navy', className }: { children: ReactNode; tone?: 'navy' | 'light' | 'green' | 'slate'; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
        tone === 'navy' && 'bg-navy-900 text-white',
        tone === 'light' && 'bg-white/95 text-navy-900 shadow-sm',
        tone === 'green' && 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
        tone === 'slate' && 'bg-slate-100 text-slate-600',
        className,
      )}
    >
      {children}
    </span>
  )
}
