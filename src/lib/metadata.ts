import type { Metadata } from 'next'

import { defaultLocale, type Locale, locales } from '@/i18n/locales'

/** Public site address: explicit setting, then Vercel's production domain, then localhost. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '')

/** Public URL of a path in a given locale (the default locale has no prefix). */
export function localizedPath(locale: Locale, path: string) {
  const clean = path === '/' ? '' : path
  return locale === defaultLocale ? clean || '/' : `/${locale}${clean}`
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
}: {
  locale: Locale
  path: string
  title?: string
  description?: string | null
  image?: string | null
}): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [l, localizedPath(l, path)]))
  return {
    title,
    description: description ?? undefined,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: { ...languages, 'x-default': localizedPath(defaultLocale, path) },
    },
    openGraph: {
      title,
      description: description ?? undefined,
      url: localizedPath(locale, path),
      ...(image ? { images: [{ url: image }] } : {}),
    },
  }
}
