import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { TracksSection } from '@/components/sections/TracksSection'
import { MediaImage } from '@/components/ui/MediaImage'
import { PageHeader } from '@/components/ui/PageHeader'
import { RichText } from '@/components/ui/RichText'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/metadata'
import { getAboutPage, getHomePage, getSiteSettings } from '@/lib/queries'

export const revalidate = 300

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const [t, about] = await Promise.all([getTranslations({ locale, namespace: 'about' }), getAboutPage(locale)])
  return pageMetadata({ locale, path: '/about', title: t('title'), description: about.intro })
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [about, home, settings, t] = await Promise.all([getAboutPage(locale), getHomePage(locale), getSiteSettings(locale), getTranslations('about')])

  return (
    <>
      <PageHeader title={t('title')} lead={about.intro || t('lead')} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <MediaImage media={about.image} ratio={4 / 5} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] rounded-3xl lg:sticky lg:top-28 lg:aspect-[4/5]" />
          <div>
            <RichText data={about.content} />
          </div>
        </div>
      </Section>

      <TracksSection tracks={home.tracks} admissionUrl={settings.admissionUrl} tone="muted" />

      {about.values && about.values.length > 0 && (
        <Section>
          <SectionHeader title={t('valuesTitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((value, i) => (
              <div key={value.id ?? i} className="rounded-2xl bg-navy-50 p-7">
                <span className="font-serif text-sm font-semibold text-accent-600">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-sans text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{value.text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {about.timeline && about.timeline.length > 0 && (
        <Section tone="muted">
          <SectionHeader title={t('historyTitle')} />
          <ol className="relative grid gap-10 border-l-2 border-navy-100 pl-8 sm:ml-4">
            {about.timeline.map((entry, i) => (
              <li key={entry.id ?? i} className="relative">
                <span className="absolute top-1.5 -left-[41px] size-4 rounded-full border-4 border-white bg-navy-900 ring-2 ring-navy-100" aria-hidden />
                <p className="font-serif text-2xl font-semibold text-navy-900">{entry.year}</p>
                <p className="mt-1 max-w-2xl text-lg text-slate-600">{entry.text}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {about.leadership && about.leadership.length > 0 && (
        <Section>
          <SectionHeader title={t('leadershipTitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.leadership.map((person, i) => (
              <figure key={person.id ?? i} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
                <MediaImage media={person.photo} ratio={4 / 5} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/5]" />
                <figcaption className="p-5">
                  <p className="font-semibold text-navy-900">{person.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{person.position}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
