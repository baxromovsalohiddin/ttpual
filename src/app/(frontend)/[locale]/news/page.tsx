import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { NewsCard } from '@/components/cards/NewsCard'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pagination } from '@/components/ui/Pagination'
import { Section } from '@/components/ui/Section'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/metadata'
import { getNews } from '@/lib/queries'

type Props = { params: Promise<{ locale: Locale }>; searchParams: Promise<{ page?: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'news' })
  return pageMetadata({ locale, path: '/news', title: t('title'), description: t('lead') })
}

export default async function NewsPage({ params, searchParams }: Props) {
  const { locale } = await params
  const page = Math.max(1, Number.parseInt((await searchParams).page ?? '1', 10) || 1)
  setRequestLocale(locale)

  const [news, t] = await Promise.all([getNews({ locale, page }), getTranslations('news')])

  return (
    <>
      <PageHeader title={t('title')} lead={t('lead')} />
      <Section>
        {news.docs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.docs.map((item) => (
              <NewsCard key={item.id} item={item} locale={locale} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-navy-50 p-10 text-center text-slate-600">{t('empty')}</p>
        )}
        <Pagination page={news.page ?? 1} totalPages={news.totalPages} pathname="/news" />
      </Section>
    </>
  )
}
