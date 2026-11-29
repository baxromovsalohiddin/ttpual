import { getTranslations } from 'next-intl/server'

import type { SiteSetting } from '@/payload-types'
import { Link } from '@/i18n/navigation'
import { socialHref, telHref } from '@/lib/utils'

import { Facebook, Instagram, Mail, MapPin, Phone, Telegram, YouTube } from '../ui/Icons'
import { Brand } from './Brand'
import { NAV_ITEMS } from './nav'

const SOCIAL = [
  { key: 'telegram', label: 'Telegram', Icon: Telegram },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'youtube', label: 'YouTube', Icon: YouTube },
] as const

export async function Footer({ settings }: { settings: SiteSetting }) {
  const t = await getTranslations('footer')
  const nav = await getTranslations('nav')
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <Brand tone="light" />
          <p className="mt-6 text-sm leading-relaxed">{t('tagline')}</p>
          <div className="mt-6 flex gap-2">
            {SOCIAL.map(({ key, label, Icon }) => {
              const value = settings.social?.[key]
              if (!value) return null
              return (
                <a
                  key={key}
                  href={socialHref(key, value)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full bg-white/5 text-white transition-colors hover:bg-white/15"
                >
                  <Icon width={18} />
                </a>
              )
            })}
          </div>
        </div>

        <div>
          <h2 className="mb-5 font-sans text-sm font-semibold tracking-wider text-white uppercase">{t('explore')}</h2>
          <ul className="grid gap-3 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="hover:text-white">
                  {nav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 font-sans text-sm font-semibold tracking-wider text-white uppercase">{t('contact')}</h2>
          <ul className="grid gap-4 text-sm">
            <li className="flex gap-3">
              <MapPin width={18} className="mt-0.5 shrink-0 text-navy-400" />
              <span>{settings.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone width={18} className="shrink-0 text-navy-400" />
              <a href={telHref(settings.phone)} className="hover:text-white">
                {settings.phone}
              </a>
            </li>
            {settings.email && (
              <li className="flex gap-3">
                <Mail width={18} className="shrink-0 text-navy-400" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2010–{year} TTPU Academic Lyceum. {t('rights')}
          </p>
          {/* The admin panel has its own root layout, so a full page load is intended. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/admin" className="hover:text-white">
            {t('staff')}
          </a>
        </div>
      </div>
    </footer>
  )
}
