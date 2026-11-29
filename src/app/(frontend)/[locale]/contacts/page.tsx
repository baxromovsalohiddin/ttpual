import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'

import { ExternalButton } from '@/components/ui/Button'
import { Clock, ExternalLink, Facebook, Instagram, Mail, MapPin, Phone, Telegram, YouTube } from '@/components/ui/Icons'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/metadata'
import { getSiteSettings } from '@/lib/queries'
import { socialHref, telHref } from '@/lib/utils'

export const revalidate = 300

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contacts' })
  return pageMetadata({ locale, path: '/contacts', title: t('title'), description: t('lead') })
}

export default async function ContactsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [settings, t, home] = await Promise.all([getSiteSettings(locale), getTranslations('contacts'), getTranslations('home')])

  const mapQuery = encodeURIComponent(settings.mapQuery || settings.plusCode || settings.address)
  const socials = [
    { key: 'telegram', label: 'Telegram', Icon: Telegram },
    { key: 'instagram', label: 'Instagram', Icon: Instagram },
    { key: 'facebook', label: 'Facebook', Icon: Facebook },
    { key: 'youtube', label: 'YouTube', Icon: YouTube },
  ] as const

  return (
    <>
      <PageHeader title={t('title')} lead={t('lead')} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <ContactItem icon={<MapPin />} label={t('address')}>
              <p>{settings.address}</p>
              {settings.plusCode && <p className="mt-1 text-sm text-slate-500">{settings.plusCode}</p>}
            </ContactItem>
            <ContactItem icon={<Phone />} label={t('phone')}>
              <a href={telHref(settings.phone)} className="hover:text-accent-600">
                {settings.phone}
              </a>
            </ContactItem>
            {settings.email && (
              <ContactItem icon={<Mail />} label={t('email')}>
                <a href={`mailto:${settings.email}`} className="hover:text-accent-600">
                  {settings.email}
                </a>
              </ContactItem>
            )}
            {settings.workingHours && (
              <ContactItem icon={<Clock />} label={t('hours')}>
                {settings.workingHours}
              </ContactItem>
            )}
            {socials.some((s) => settings.social?.[s.key]) && (
              <div className="flex flex-wrap gap-2 pt-2">
                {socials.map(({ key, label, Icon }) => {
                  const value = settings.social?.[key]
                  if (!value) return null
                  return (
                    <a key={key} href={socialHref(key, value)} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-navy-50 px-4 text-sm font-medium text-navy-900 hover:bg-navy-100">
                      <Icon width={16} /> {label}
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          <div className="flex flex-col overflow-hidden rounded-3xl ring-1 ring-slate-200">
            <iframe
              title={t('map')}
              src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
              className="min-h-[360px] w-full flex-1 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-navy-50 py-3 text-sm font-semibold text-navy-900 hover:bg-navy-100">
              {t('openMap')} <ExternalLink width={14} />
            </a>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold">{t('admissionTitle')}</h2>
            <p className="mt-3 text-lg text-slate-600">{settings.admissionNote || t('admissionText')}</p>
          </div>
          <ExternalButton href={settings.admissionUrl} size="lg">
            {home('admissionCta')} <ExternalLink width={16} />
          </ExternalButton>
        </div>
      </Section>
    </>
  )
}

function ContactItem({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">{icon}</span>
      <div>
        <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">{label}</p>
        <div className="mt-1 text-lg font-medium text-navy-900">{children}</div>
      </div>
    </div>
  )
}
