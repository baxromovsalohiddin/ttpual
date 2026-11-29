import '@fontsource-variable/inter'
import '@fontsource-variable/lora'
import '../globals.css'

import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { routing } from '@/i18n/routing'
import type { Locale } from '@/i18n/locales'
import { siteUrl } from '@/lib/metadata'
import { getSiteSettings } from '@/lib/queries'

type Props = { children: ReactNode; params: Promise<{ locale: string }> }

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = { themeColor: '#0a2640' }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('fullName'), template: `%s · ${t('siteName')}` },
    description: t('description'),
    applicationName: t('siteName'),
    icons: { icon: '/brand/favicon.png', apple: '/brand/apple-touch-icon.png' },
    openGraph: { type: 'website', siteName: t('siteName'), locale, images: [{ url: '/brand/logo-full.png' }] },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const [settings, t] = await Promise.all([getSiteSettings(locale as Locale), getTranslations({ locale, namespace: 'nav' })])

  return (
    <html lang={locale}>
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow">
            {t('skip')}
          </a>
          <Header settings={settings} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer settings={settings} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
