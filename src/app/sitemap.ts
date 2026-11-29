import type { MetadataRoute } from 'next'

import { locales } from '@/i18n/locales'
import { localizedPath, siteUrl } from '@/lib/metadata'
import { getPayloadClient } from '@/lib/payload'

export const revalidate = 3600

const STATIC_PATHS = ['/', '/about', '/projects', '/volunteering', '/news', '/contacts']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient()
  const published = { _status: { equals: 'published' } } as const
  const [news, projects] = await Promise.all([
    payload.find({ collection: 'news', where: published, limit: 1000, depth: 0, select: { slug: true, updatedAt: true } }),
    payload.find({ collection: 'projects', where: published, limit: 1000, depth: 0, select: { slug: true, updatedAt: true } }),
  ])

  const entry = (path: string, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: siteUrl + localizedPath('uz', path),
    lastModified,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, siteUrl + localizedPath(l, path)])) },
  })

  return [
    ...STATIC_PATHS.map((p) => entry(p)),
    ...news.docs.map((d) => entry(`/news/${d.slug}`, d.updatedAt)),
    ...projects.docs.map((d) => entry(`/projects/${d.slug}`, d.updatedAt)),
  ]
}
