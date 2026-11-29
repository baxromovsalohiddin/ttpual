/**
 * Fills an empty database with demo content and a first administrator.
 *
 *   SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD=... pnpm seed
 *
 * Runs on every Vercel deploy but only fills a fresh, empty database.
 */
import type { Payload, RequestContext } from 'payload'
import { getPayload } from 'payload'

import config from '@/payload.config'
import type { Locale } from '@/i18n/locales'
import { locales } from '@/i18n/locales'

import { about, home, type L, news, opportunities, projects, settings } from './content'
import { fillTracks } from './fillTracks'

const context: RequestContext = { disableRevalidate: true }
const translated = locales.filter((l) => l !== 'uz')

/** Minimal Lexical rich-text document made of plain paragraphs. */
function paragraphs(texts: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: texts.map((text) => ({
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        textFormat: 0,
        children: [{ type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }],
      })),
    },
  }
}

const pick = <T,>(value: L<T>, locale: Locale) => value[locale]

async function seedAdmin(payload: Payload) {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  const { totalDocs } = await payload.count({ collection: 'users' })
  if (totalDocs > 0) return payload.logger.info('Users already exist, skipping admin account.')
  if (!email || !password) {
    return payload.logger.warn('No SEED_ADMIN_EMAIL/SEED_ADMIN_PASSWORD set. Create the first account at /admin instead.')
  }
  await payload.create({ collection: 'users', data: { email, password, name: 'Administrator', role: 'admin' }, context })
  payload.logger.info(`Created administrator ${email}`)
}

async function seedGlobals(payload: Payload) {
  for (const locale of locales) {
    await payload.updateGlobal({
      slug: 'site-settings',
      locale,
      context,
      data: {
        address: pick(settings.address, locale),
        plusCode: settings.plusCode,
        mapQuery: settings.mapQuery,
        phone: settings.phone,
        email: settings.email,
        workingHours: pick(settings.workingHours, locale),
        admissionUrl: settings.admissionUrl,
        admissionNote: pick(settings.admissionNote, locale),
      },
    })
  }

  // Arrays with localized fields: create rows in the default locale, then translate by row id.
  const homeDoc = await payload.updateGlobal({
    slug: 'home-page',
    locale: 'uz',
    context,
    data: {
      hero: { title: home.hero.title.uz, subtitle: home.hero.subtitle.uz },
      stats: home.stats.map((s) => ({ value: s.value, label: s.label.uz })),
      highlights: home.highlights.map((h) => ({ title: h.title.uz, text: h.text.uz })),
    },
  })
  for (const locale of translated) {
    await payload.updateGlobal({
      slug: 'home-page',
      locale,
      context,
      data: {
        hero: { title: home.hero.title[locale], subtitle: home.hero.subtitle[locale] },
        stats: homeDoc.stats?.map((row, i) => ({ id: row.id, value: row.value, label: home.stats[i].label[locale] })),
        highlights: homeDoc.highlights?.map((row, i) => ({ id: row.id, title: home.highlights[i].title[locale], text: home.highlights[i].text[locale] })),
      },
    })
  }

  const aboutDoc = await payload.updateGlobal({
    slug: 'about-page',
    locale: 'uz',
    context,
    data: {
      intro: about.intro.uz,
      content: paragraphs(about.content.uz),
      values: about.values.map((v) => ({ title: v.title.uz, text: v.text.uz })),
      timeline: about.timeline.map((t) => ({ year: t.year, text: t.text.uz })),
    },
  })
  for (const locale of translated) {
    await payload.updateGlobal({
      slug: 'about-page',
      locale,
      context,
      data: {
        intro: about.intro[locale],
        content: paragraphs(about.content[locale]),
        values: aboutDoc.values?.map((row, i) => ({ id: row.id, title: about.values[i].title[locale], text: about.values[i].text[locale] })),
        timeline: aboutDoc.timeline?.map((row, i) => ({ id: row.id, year: row.year, text: about.timeline[i].text[locale] })),
      },
    })
  }
  await fillTracks(payload)
  payload.logger.info('Seeded site settings, home page and about page.')
}

async function exists(payload: Payload, collection: 'news' | 'projects' | 'volunteer-opportunities', slug: string) {
  const { totalDocs } = await payload.count({ collection, where: { slug: { equals: slug } } })
  return totalDocs > 0
}

async function seedProjects(payload: Payload) {
  for (const p of projects) {
    if (await exists(payload, 'projects', p.slug)) continue
    const doc = await payload.create({
      collection: 'projects',
      locale: 'uz',
      context,
      data: {
        _status: 'published',
        slug: p.slug,
        category: p.category,
        year: p.year,
        featured: p.featured ?? false,
        title: p.title.uz,
        summary: p.summary.uz,
        content: paragraphs(p.body.uz),
        award: p.award?.uz,
        students: p.students,
        mentor: p.mentor,
      },
    })
    for (const locale of translated) {
      await payload.update({
        collection: 'projects',
        id: doc.id,
        locale,
        context,
        data: { _status: 'published', title: p.title[locale], summary: p.summary[locale], content: paragraphs(p.body[locale]), award: p.award?.[locale] },
      })
    }
  }
  payload.logger.info(`Seeded ${projects.length} projects.`)
}

async function seedNews(payload: Payload) {
  for (const n of news) {
    if (await exists(payload, 'news', n.slug)) continue
    const publishedAt = new Date(Date.now() - n.daysAgo * 86_400_000).toISOString()
    const doc = await payload.create({
      collection: 'news',
      locale: 'uz',
      context,
      data: { _status: 'published', slug: n.slug, category: n.category, publishedAt, title: n.title.uz, excerpt: n.excerpt.uz, content: paragraphs(n.body.uz) },
    })
    for (const locale of translated) {
      await payload.update({
        collection: 'news',
        id: doc.id,
        locale,
        context,
        data: { _status: 'published', title: n.title[locale], excerpt: n.excerpt[locale], content: paragraphs(n.body[locale]) },
      })
    }
  }
  payload.logger.info(`Seeded ${news.length} news articles.`)
}

async function seedOpportunities(payload: Payload) {
  const day = (offset: number) => new Date(Date.now() + offset * 86_400_000).toISOString()
  for (const o of opportunities) {
    if (await exists(payload, 'volunteer-opportunities', o.slug)) continue
    const doc = await payload.create({
      collection: 'volunteer-opportunities',
      locale: 'uz',
      context,
      data: {
        _status: 'published',
        slug: o.slug,
        availability: o.availability,
        hours: o.hours,
        startDate: day(o.startInDays),
        endDate: day(o.endInDays),
        contact: o.contact,
        title: o.title.uz,
        description: o.description.uz,
        organizer: o.organizer.uz,
        location: o.location.uz,
      },
    })
    for (const locale of translated) {
      await payload.update({
        collection: 'volunteer-opportunities',
        id: doc.id,
        locale,
        context,
        data: { _status: 'published', title: o.title[locale], description: o.description[locale], organizer: o.organizer[locale], location: o.location[locale] },
      })
    }
  }
  payload.logger.info(`Seeded ${opportunities.length} volunteer opportunities.`)
}

const payload = await getPayload({ config })
await seedAdmin(payload)

// Demo content only goes into a fresh database, so redeploys never undo editors' changes.
// Pass --force (pnpm seed --force) to fill in missing demo documents anyway.
const existing = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
if (existing.phone && !process.argv.includes('--force')) {
  payload.logger.info('Site already has content, skipping demo content.')
} else {
  await seedGlobals(payload)
  await seedProjects(payload)
  await seedNews(payload)
  await seedOpportunities(payload)
  payload.logger.info('Seed complete.')
}
process.exit(0)
