import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

import { ArrowLeft, ArrowRight } from './Icons'

export async function Pagination({ page, totalPages, pathname }: { page: number; totalPages: number; pathname: string }) {
  if (totalPages <= 1) return null
  const t = await getTranslations('news')
  const link = 'inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold ring-1 ring-inset ring-navy-200 transition-colors hover:bg-navy-50'

  return (
    <nav className="mt-14 flex items-center justify-between gap-4" aria-label="Pagination">
      {page > 1 ? (
        <Link href={page - 1 > 1 ? `${pathname}?page=${page - 1}` : pathname} className={link}>
          <ArrowLeft width={16} /> {t('previous')}
        </Link>
      ) : (
        <span />
      )}
      <span className="text-sm text-slate-500">{t('page', { page, total: totalPages })}</span>
      {page < totalPages ? (
        <Link href={`${pathname}?page=${page + 1}`} className={cn(link)}>
          {t('next')} <ArrowRight width={16} />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
