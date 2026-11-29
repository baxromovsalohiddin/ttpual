import { getTranslations } from 'next-intl/server'

import type { News } from '@/payload-types'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/locales'
import { formatDate } from '@/lib/utils'

import { MediaImage } from '../ui/MediaImage'

export async function NewsCard({ item, locale }: { item: News; locale: Locale }) {
  const t = await getTranslations('news.categories')
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5">
      <MediaImage media={item.cover} className="aspect-[3/2] transition-transform duration-500 group-hover:scale-[1.02]" />
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3 text-xs font-medium text-slate-500">
          <span className="font-semibold tracking-wide text-accent-600 uppercase">{t(item.category)}</span>
          <span aria-hidden>·</span>
          <time dateTime={item.publishedAt}>{formatDate(item.publishedAt, locale)}</time>
        </div>
        <h3 className="text-xl leading-snug font-semibold">
          <Link href={`/news/${item.slug}`} className="after:absolute after:inset-0">
            {item.title}
          </Link>
        </h3>
        {item.excerpt && <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-slate-600">{item.excerpt}</p>}
      </div>
    </article>
  )
}
