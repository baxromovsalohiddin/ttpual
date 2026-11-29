import { getTranslations } from 'next-intl/server'

import type { VolunteerOpportunity } from '@/payload-types'
import type { Locale } from '@/i18n/locales'
import { formatDate } from '@/lib/utils'

import { Badge } from '../ui/Badge'
import { Calendar, Clock, MapPin, Phone } from '../ui/Icons'

export async function OpportunityCard({ item, locale }: { item: VolunteerOpportunity; locale: Locale }) {
  const t = await getTranslations('volunteering')
  const open = item.availability === 'open'
  const dates = [item.startDate, item.endDate].filter(Boolean).map((d) => formatDate(d, locale, { month: 'short' }))

  return (
    <article className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-slate-200">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Badge tone={open ? 'green' : 'slate'}>{open ? t('open') : t('completed')}</Badge>
        {typeof item.hours === 'number' && item.hours > 0 && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
            <Clock width={16} /> {t('hours', { count: item.hours })}
          </span>
        )}
      </div>
      <h3 className="text-xl leading-snug font-semibold">{item.title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{item.description}</p>
      <dl className="mt-5 grid gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
        {dates.length > 0 && (
          <div className="flex items-center gap-2">
            <Calendar width={16} className="text-navy-400" />
            <dt className="sr-only">Date</dt>
            <dd>{dates.join(' – ')}</dd>
          </div>
        )}
        {item.location && (
          <div className="flex items-center gap-2">
            <MapPin width={16} className="text-navy-400" />
            <dt className="sr-only">{t('location')}</dt>
            <dd>{item.location}</dd>
          </div>
        )}
        {item.contact && open && (
          <div className="flex items-center gap-2">
            <Phone width={16} className="text-navy-400" />
            <dt className="sr-only">{t('contact')}</dt>
            <dd>{item.contact}</dd>
          </div>
        )}
      </dl>
    </article>
  )
}
