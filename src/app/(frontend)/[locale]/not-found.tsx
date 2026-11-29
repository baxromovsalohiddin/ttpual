import { getTranslations } from 'next-intl/server'

import { ButtonLink } from '@/components/ui/Button'

export default async function NotFound() {
  const t = await getTranslations('notFound')
  return (
    <div className="container-site flex flex-col items-center py-32 text-center">
      <p className="font-serif text-7xl font-semibold text-navy-200">404</p>
      <h1 className="mt-6 text-3xl font-semibold">{t('title')}</h1>
      <p className="mt-3 max-w-md text-slate-600">{t('text')}</p>
      <ButtonLink href="/" className="mt-8" size="lg">
        {t('home')}
      </ButtonLink>
    </div>
  )
}
