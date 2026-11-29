'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

import { buttonClasses } from '../ui/Button'
import { Close, ExternalLink, Menu } from '../ui/Icons'
import { LocaleSwitcher } from './LocaleSwitcher'
import { NAV_ITEMS, isActive } from './nav'

export function MainNav({ admissionUrl }: { admissionUrl: string }) {
  const t = useTranslations('nav')
  const pathname = usePathname()
  // The menu remembers the page it was opened on, so it closes by itself after navigation.
  const [openedOn, setOpenedOn] = useState<string | null>(null)
  const open = openedOn === pathname

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <nav aria-label="Main" className="hidden xl:block">
        <ul className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-3 py-2 text-[15px] font-medium whitespace-nowrap transition-colors',
                    active ? 'text-navy-900' : 'text-slate-600 hover:text-navy-900',
                    active && 'after:absolute after:inset-x-3 after:-bottom-[21px] after:h-0.5 after:rounded-full after:bg-navy-900',
                  )}
                >
                  {t(item.key)}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <a href={admissionUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses('primary', 'md', 'hidden sm:inline-flex')}>
          {t('apply')} <ExternalLink width={15} />
        </a>
        <button
          type="button"
          onClick={() => setOpenedOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('close') : t('menu')}
          className="grid size-10 place-items-center rounded-full text-navy-900 hover:bg-navy-50 xl:hidden"
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[var(--header-height)] bottom-0 z-40 overflow-y-auto bg-white xl:hidden"
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul className="divide-y divide-slate-100">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className="block py-4 font-serif text-2xl text-navy-900 aria-[current=page]:text-accent-600"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-6">
            <a href={admissionUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses('primary', 'lg', 'w-full')}>
              {t('apply')} <ExternalLink width={16} />
            </a>
            <LocaleSwitcher tone="light" className="justify-center" />
          </div>
        </nav>
      </div>
    </>
  )
}
