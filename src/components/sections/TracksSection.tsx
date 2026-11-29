import { getTranslations } from 'next-intl/server'
import type { ReactNode } from 'react'

import type { HomePage } from '@/payload-types'

import { ExternalButton } from '../ui/Button'
import { ExternalLink } from '../ui/Icons'
import { Section, SectionHeader } from '../ui/Section'

type Track = NonNullable<HomePage['tracks']>[number]

const ICONS: Record<Track['icon'], ReactNode> = {
  engineering: (
    <svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
    </svg>
  ),
  economics: (
    <svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 6-7" />
      <path d="M16 7h4v4" />
    </svg>
  ),
  science: (
    <svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
      <path d="M7 15h10" />
    </svg>
  ),
}

/** The lyceum's study tracks with their entrance exams, edited under Home page → Study tracks. */
export async function TracksSection({ tracks, admissionUrl, tone = 'white' }: { tracks: HomePage['tracks']; admissionUrl: string; tone?: 'white' | 'muted' }) {
  if (!tracks || tracks.length === 0) return null
  const t = await getTranslations('tracks')

  return (
    <Section tone={tone} id="tracks" className={tone === 'muted' ? 'pt-28 sm:pt-32' : undefined}>
      <SectionHeader title={t('title')} lead={t('lead')} />
      <div className="grid gap-6 md:grid-cols-2">
        {tracks.map((track, i) => (
          <article key={track.id ?? i} className="flex flex-col rounded-3xl bg-white p-8 ring-1 ring-slate-200 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-navy-900 text-white">{ICONS[track.icon]}</span>
              <h3 className="text-2xl font-semibold sm:text-3xl">{track.name}</h3>
            </div>
            <p className="mt-5 flex-1 text-lg leading-relaxed text-slate-600">{track.description}</p>
            {track.exams && track.exams.length > 0 && (
              <div className="mt-8 border-t border-slate-100 pt-6">
                <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">{t('exams')}</h4>
                <ol className="mt-3 flex flex-wrap gap-2">
                  {track.exams.map((exam, j) => (
                    <li key={exam.id ?? j} className="inline-flex items-center gap-2 rounded-full bg-navy-50 py-1.5 pr-4 pl-1.5 text-[15px] font-medium text-navy-900 ring-1 ring-navy-100">
                      <span className="grid size-6 place-items-center rounded-full bg-navy-900 text-xs font-semibold text-white">{j + 1}</span>
                      {exam.subject}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </article>
        ))}
      </div>
      <div className="mt-10">
        <ExternalButton href={admissionUrl} size="lg">
          {t('apply')} <ExternalLink width={16} />
        </ExternalButton>
      </div>
    </Section>
  )
}
