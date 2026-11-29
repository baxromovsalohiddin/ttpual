import 'server-only'

import type { Where } from 'payload'
import { cache } from 'react'

import type { Project } from '@/payload-types'
import type { Locale } from '@/i18n/locales'

import { getPayloadClient } from './payload'

export const NEWS_PAGE_SIZE = 9

const published: Where = { _status: { equals: 'published' } }

/** Used until staff fill in Site settings, so the layout never renders empty links. */
const SETTINGS_FALLBACK = { address: '', phone: '', admissionUrl: 'https://my.edu.uz/uz' }

export const getSiteSettings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', locale, depth: 0 })
  return {
    ...settings,
    address: settings.address || SETTINGS_FALLBACK.address,
    phone: settings.phone || SETTINGS_FALLBACK.phone,
    admissionUrl: settings.admissionUrl || SETTINGS_FALLBACK.admissionUrl,
  }
})

export const getHomePage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'home-page', locale, depth: 1 })
})

export const getAboutPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'about-page', locale, depth: 1 })
})

export async function getNews({ locale, page = 1, limit = NEWS_PAGE_SIZE }: { locale: Locale; page?: number; limit?: number }) {
  const payload = await getPayloadClient()
  return payload.find({
    collection: 'news',
    locale,
    where: published,
    sort: '-publishedAt',
    limit,
    page,
    depth: 1,
  })
}

export const getNewsBySlug = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'news',
    locale,
    where: { and: [published, { slug: { equals: slug } }] },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})

export async function getProjects({
  locale,
  category,
  featured,
  limit = 100,
  excludeId,
}: {
  locale: Locale
  category?: Project['category']
  featured?: boolean
  limit?: number
  excludeId?: number
}) {
  const payload = await getPayloadClient()
  const conditions: Where[] = [published]
  if (category) conditions.push({ category: { equals: category } })
  if (featured) conditions.push({ featured: { equals: true } })
  if (excludeId) conditions.push({ id: { not_equals: excludeId } })

  const { docs } = await payload.find({
    collection: 'projects',
    locale,
    where: { and: conditions },
    sort: ['-featured', '-year', '-createdAt'],
    limit,
    depth: 1,
  })
  return docs
}

export const getProjectBySlug = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'projects',
    locale,
    where: { and: [published, { slug: { equals: slug } }] },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})

export async function getOpportunities(locale: Locale) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'volunteer-opportunities',
    locale,
    where: published,
    sort: ['availability', '-startDate'],
    limit: 50,
    depth: 0,
  })
  return docs
}

/** Approved certificates for the volunteers wall, plus network totals. */
export async function getVolunteerWall(locale: Locale) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'volunteer-certificates',
    locale,
    where: { status: { equals: 'approved' } },
    sort: '-issueDate',
    limit: 500,
    depth: 1,
    overrideAccess: false,
  })

  const hours = docs.reduce((sum, doc) => sum + (doc.hours ?? 0), 0)
  const students = new Set(docs.map((doc) => `${doc.studentName.trim().toLowerCase()}|${doc.grade.trim().toLowerCase()}`)).size

  return { certificates: docs, stats: { certificates: docs.length, hours, students } }
}
