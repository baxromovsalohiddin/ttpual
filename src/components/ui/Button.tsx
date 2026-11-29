import type { ComponentProps, ReactNode } from 'react'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'light' | 'outline-light' | 'ghost'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-navy-900 text-white hover:bg-navy-800 shadow-sm',
  secondary: 'bg-white text-navy-900 ring-1 ring-inset ring-navy-200 hover:bg-navy-50',
  light: 'bg-white text-navy-900 hover:bg-navy-50 shadow-sm',
  'outline-light': 'text-white ring-1 ring-inset ring-white/40 hover:bg-white/10',
  ghost: 'text-navy-800 hover:bg-navy-50',
}

const sizes: Record<Size, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  )
}

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode }

/** Internal, locale-aware link styled as a button. */
export function ButtonLink({ variant, size, className, ...props }: CommonProps & ComponentProps<typeof Link>) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />
}

/** External link (opens in a new tab) styled as a button. */
export function ExternalButton({ variant, size, className, ...props }: CommonProps & ComponentProps<'a'>) {
  return <a target="_blank" rel="noopener noreferrer" className={buttonClasses(variant, size, className)} {...props} />
}
