import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export async function Brand({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const t = await getTranslations('meta')
  return (
    <Link href="/" className={cn('flex items-center gap-3', className)} aria-label={t('siteName')}>
      <span className={cn('grid shrink-0 place-items-center', tone === 'light' && 'rounded-xl bg-white p-1.5')}>
        <Image src="/brand/shield.png" alt="" width={40} height={47} priority className="h-[47px] w-auto" />
      </span>
      <span className="min-w-0 leading-tight">
        <span className={cn('block font-serif text-base font-semibold tracking-wide whitespace-nowrap sm:text-[17px]', tone === 'dark' ? 'text-navy-900' : 'text-white')}>
          TTPU Academic Lyceum
        </span>
        <span className={cn('hidden text-xs whitespace-nowrap sm:block', tone === 'dark' ? 'text-slate-500' : 'text-navy-200')}>Turin Polytechnic University in Tashkent</span>
      </span>
    </Link>
  )
}
