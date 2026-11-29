import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { NewsCard } from '@/components/cards/NewsCard'
import { ArrowLeft } from '@/components/ui/Icons'
import { MediaImage } from '@/components/ui/MediaImage'
import { RichText } from '@/components/ui/RichText'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/metadata'
import { getNews, getNewsBySlug } from '@/lib/queries'
import { asMedia, formatDate } from '@/lib/utils'

export const revalidate = 300

type Props = { params: Promise<{ locale: Locale; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const item = await getNewsBySlug(slug, locale)
  if (!item) return {}
  const cover = asMedia(item.cover)
  return pageMetadata({ locale, path: `/news/${slug}`, title: item.title, description: item.excerpt, image: cover?.sizes?.card?.url ?? cover?.url })
}

export default async function NewsArticlePage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const item = await getNewsBySlug(slug, locale)
  if (!item) notFound()

  const [t, latest] = await Promise.all([getTranslations('news'), getNews({ locale, limit: 4 })])
  const more = latest.docs.filter((n) => n.id !== item.id).slice(0, 3)

  return (
    <article>
      <header className="container-site max-w-3xl pt-14 sm:pt-20">
        <Link href="/news" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-navy-900">
          <ArrowLeft width={16} /> {t('title')}
        </Link>
        <div className="mb-4 flex items-center gap-3 text-sm text-slate-500">
          <span className="font-semibold tracking-wide text-accent-600 uppercase">{t(`categories.${item.category}`)}</span>
          <span aria-hidden>·</span>
          <time dateTime={item.publishedAt}>{formatDate(item.publishedAt, locale)}</time>
        </div>
        <h1 className="text-4xl leading-tight font-semibold sm:text-5xl">{item.title}</h1>
        {item.excerpt && <p className="mt-5 text-xl leading-relaxed text-slate-600">{item.excerpt}</p>}
      </header>

      {asMedia(item.cover) && (
        <div className="container-site mt-10 max-w-5xl">
          <MediaImage media={item.cover} ratio={16 / 9} priority sizes="(min-width: 1024px) 1024px, 100vw" className="aspect-[16/9] rounded-3xl" />
        </div>
      )}

      <div className="container-site max-w-3xl py-12 sm:py-16">
        <RichText data={item.content} />
      </div>

      {more.length > 0 && (
        <Section tone="muted">
          <SectionHeader title={t('more')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((n) => (
              <NewsCard key={n.id} item={n} locale={locale} />
            ))}
          </div>
        </Section>
      )}
    </article>
  )
}
