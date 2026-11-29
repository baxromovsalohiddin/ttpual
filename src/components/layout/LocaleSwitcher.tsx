'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useTransition } from 'react'

import { usePathname, useRouter } from '@/i18n/navigation'
import { type Locale, localeNames, localeShort, locales } from '@/i18n/locales'
import { cn } from '@/lib/utils'

export function LocaleSwitcher({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const t = useTranslations('nav')
  const current = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()
  const [pending, startTransition] = useTransition()

  const change = (locale: Locale) => {
    startTransition(() => {
      // Slugs are shared between languages, so the same path works in every locale.
      router.replace(pathname, { locale, scroll: false })
    })
  }

  return (
    <div role="group" aria-label={t('language')} className={cn('flex items-center gap-0.5', pending && 'opacity-60', className)}>
      {locales.map((locale) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          title={localeNames[locale]}
          aria-pressed={locale === current}
          onClick={() => change(locale)}
          className={cn(
            'rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors',
            tone === 'dark'
              ? locale === current
                ? 'bg-white/15 text-white'
                : 'text-navy-200 hover:text-white'
              : locale === current
                ? 'bg-navy-900 text-white'
                : 'text-navy-700 hover:bg-navy-50',
          )}
        >
          {localeShort[locale]}
        </button>
      ))}
    </div>
  )
}
