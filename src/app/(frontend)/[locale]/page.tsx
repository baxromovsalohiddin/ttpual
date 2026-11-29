import Image from 'next/image'
import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { NewsCard } from '@/components/cards/NewsCard'
import { ProjectCard } from '@/components/cards/ProjectCard'
import { TracksSection } from '@/components/sections/TracksSection'
import { ButtonLink, ExternalButton } from '@/components/ui/Button'
import { ArrowRight, Check, ExternalLink, Heart } from '@/components/ui/Icons'
import { MediaImage } from '@/components/ui/MediaImage'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/metadata'
import { getHomePage, getNews, getProjects, getSiteSettings, getVolunteerWall } from '@/lib/queries'
import { asMedia } from '@/lib/utils'

export const revalidate = 300

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata({ locale, path: '/' })
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const [home, settings, projects, news, volunteers, t, common, meta] = await Promise.all([
    getHomePage(locale),
    getSiteSettings(locale),
    getProjects({ locale, limit: 3 }),
    getNews({ locale, limit: 3 }),
    getVolunteerWall(locale),
    getTranslations('home'),
    getTranslations('common'),
    getTranslations('meta'),
  ])

  const heroImage = asMedia(home.hero?.image)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]" aria-hidden />
        <div className="container-site relative grid items-center gap-12 pt-16 pb-28 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pt-24 lg:pb-36">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-navy-100 uppercase ring-1 ring-white/15">
              {home.hero?.eyebrow || common('since', { year: 2010 })}
            </p>
            <h1 className="text-4xl leading-[1.08] font-semibold text-white sm:text-5xl lg:text-6xl">{home.hero?.title || meta('fullName')}</h1>
            {home.hero?.subtitle && <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">{home.hero.subtitle}</p>}
            <div className="mt-10 flex flex-wrap gap-3">
              <ExternalButton href={settings.admissionUrl} variant="light" size="lg">
                {t('admissionCta')} <ExternalLink width={16} />
              </ExternalButton>
              <ButtonLink href="/projects" variant="outline-light" size="lg">
                {t('projectsTitle')} <ArrowRight width={16} />
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            {heroImage ? (
              <MediaImage media={heroImage} ratio={4 / 5} priority sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/5] rounded-3xl ring-1 ring-white/15 sm:aspect-[4/3] lg:aspect-[4/5]" />
            ) : (
              <div className="relative mx-auto grid aspect-square max-w-sm place-items-center">
                <div className="absolute inset-0 rounded-full border border-white/10" />
                <div className="absolute inset-8 rounded-full border border-white/10" />
                <div className="absolute inset-16 rounded-full bg-white/[0.04]" />
                <div className="relative rounded-3xl bg-white p-6 shadow-2xl shadow-black/30">
                  <Image src="/brand/shield.png" alt="" width={160} height={188} priority />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      {home.stats && home.stats.length > 0 && (
        <div className="relative z-10 -mt-16">
          <div className="container-site">
            <dl className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 shadow-navy-900/10 ring-slate-200 lg:grid-cols-4">
              {home.stats.map((stat, i) => (
                <div key={stat.id ?? i} className="border-slate-100 p-6 sm:p-8 [&:not(:last-child)]:border-r max-lg:[&:nth-child(2)]:border-r-0 max-lg:[&:nth-child(-n+2)]:border-b">
                  <dt className="text-sm text-slate-500">{stat.label}</dt>
                  <dd className="order-first font-serif text-3xl font-semibold text-navy-900 sm:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}

      <TracksSection tracks={home.tracks} admissionUrl={settings.admissionUrl} tone="muted" />

      {/* Why us */}
      {home.highlights && home.highlights.length > 0 && (
        <Section>
          <SectionHeader eyebrow={common('partOf')} title={t('whyTitle')} />
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {home.highlights.map((item, i) => (
              <div key={item.id ?? i} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-800 ring-1 ring-navy-100">
                  <Check width={18} />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-semibold text-navy-900">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Student projects */}
      {projects.length > 0 && (
        <Section tone="muted">
          <SectionHeader
            title={t('projectsTitle')}
            lead={t('projectsLead')}
            action={
              <ButtonLink href="/projects" variant="secondary">
                {common('viewAll')} <ArrowRight width={16} />
              </ButtonLink>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Section>
      )}

      {/* Volunteering network */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-accent-400 uppercase">
                <Heart width={14} /> {t('volunteerEyebrow')}
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">{t('volunteerTitle')}</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy-200">{t('volunteerText')}</p>
              <ButtonLink href="/volunteering" variant="light" size="lg" className="mt-8">
                {t('volunteerCta')} <ArrowRight width={16} />
              </ButtonLink>
            </div>
            <VolunteerStats stats={volunteers.stats} />
          </div>
        </div>
      </Section>

      {/* News */}
      {news.docs.length > 0 && (
        <Section tone="muted">
          <SectionHeader
            title={t('newsTitle')}
            lead={t('newsLead')}
            action={
              <ButtonLink href="/news" variant="secondary">
                {common('viewAll')} <ArrowRight width={16} />
              </ButtonLink>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.docs.map((item) => (
              <NewsCard key={item.id} item={item} locale={locale} />
            ))}
          </div>
        </Section>
      )}

      {/* Admission */}
      <Section>
        <div className="flex flex-col items-start justify-between gap-8 border-t border-slate-200 pt-16 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">{t('admissionTitle')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{settings.admissionNote || t('admissionText')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ExternalButton href={settings.admissionUrl} size="lg">
              {t('admissionCta')} <ExternalLink width={16} />
            </ExternalButton>
            <ButtonLink href="/contacts" variant="secondary" size="lg">
              {t('contactCta')}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  )
}

async function VolunteerStats({ stats }: { stats: { certificates: number; hours: number; students: number } }) {
  const t = await getTranslations('volunteering')
  const items = [
    { value: stats.students, label: t('statStudents') },
    { value: stats.certificates, label: t('statCertificates') },
    { value: stats.hours, label: t('statHours') },
  ]
  return (
    <dl className="grid grid-cols-3 gap-3">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
          <dt className="text-xs leading-snug text-navy-200">{item.label}</dt>
          <dd className="order-first font-serif text-3xl font-semibold text-white">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
