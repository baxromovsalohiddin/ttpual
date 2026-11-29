import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { OpportunityCard } from '@/components/cards/OpportunityCard'
import { CertificateForm } from '@/components/forms/CertificateForm'
import { Award, FileText } from '@/components/ui/Icons'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/metadata'
import { getOpportunities, getVolunteerWall } from '@/lib/queries'
import { formatDate } from '@/lib/utils'

export const revalidate = 300

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'volunteering' })
  return pageMetadata({ locale, path: '/volunteering', title: t('title'), description: t('lead') })
}

const STEPS = ['1', '2', '3', '4'] as const

export default async function VolunteeringPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const [opportunities, wall, t] = await Promise.all([getOpportunities(locale), getVolunteerWall(locale), getTranslations('volunteering')])
  const open = opportunities.filter((o) => o.availability === 'open')
  const stats = [
    { value: wall.stats.students, label: t('statStudents') },
    { value: wall.stats.certificates, label: t('statCertificates') },
    { value: wall.stats.hours, label: t('statHours') },
  ]

  return (
    <>
      <PageHeader title={t('title')} lead={t('lead')}>
        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <dt className="text-xs text-navy-200">{s.label}</dt>
              <dd className="order-first font-serif text-3xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <Section>
        <SectionHeader title={t('howTitle')} />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step} className="rounded-2xl bg-navy-50 p-6">
              <span className="font-serif text-3xl font-semibold text-navy-300">0{step}</span>
              <h3 className="mt-3 font-sans text-lg font-semibold">{t(`steps.${step}.title`)}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{t(`steps.${step}.text`)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted" id="opportunities">
        <SectionHeader title={t('opportunitiesTitle')} />
        {opportunities.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((o) => (
              <OpportunityCard key={o.id} item={o} locale={locale} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-white p-10 text-center text-slate-600 ring-1 ring-slate-200">{t('opportunitiesEmpty')}</p>
        )}
      </Section>

      <Section id="upload">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">{t('form.title')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{t('form.lead')}</p>
          </div>
          <div className="rounded-3xl bg-navy-50 p-6 ring-1 ring-navy-100 sm:p-8">
            <CertificateForm opportunities={open.map((o) => ({ id: o.id, title: o.title }))} />
          </div>
        </div>
      </Section>

      <Section tone="muted" id="wall">
        <SectionHeader title={t('wallTitle')} lead={t('wallLead')} />
        {wall.certificates.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {wall.certificates.map((c) => (
              <li key={c.id} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
                  <Award />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-navy-900">
                    {c.studentName} <span className="font-normal text-slate-500">· {c.grade}</span>
                  </p>
                  <p className="mt-1 text-[15px] text-slate-700">{c.activity}</p>
                  <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-500">
                    {typeof c.hours === 'number' && c.hours > 0 && <span>{t('hours', { count: c.hours })}</span>}
                    {c.organization && <span>{c.organization}</span>}
                    {c.issueDate && <span>{formatDate(c.issueDate, locale, { month: 'short' })}</span>}
                  </p>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:underline">
                      <FileText width={15} /> {t('viewCertificate')}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl bg-white p-10 text-center text-slate-600 ring-1 ring-slate-200">{t('wallEmpty')}</p>
        )}
      </Section>
    </>
  )
}
