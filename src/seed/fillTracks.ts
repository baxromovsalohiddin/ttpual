import type { Payload, PayloadRequest } from 'payload'

import { locales } from '@/i18n/locales'

import { tracks } from './tracks'

/** Writes the study tracks into the Home page global in every language (only if it has none yet). */
export async function fillTracks(payload: Payload, req?: PayloadRequest) {
  const current = await payload.findGlobal({ slug: 'home-page', depth: 0, req })
  if (current.tracks && current.tracks.length > 0) return false

  const context = { disableRevalidate: true }
  const created = await payload.updateGlobal({
    slug: 'home-page',
    locale: 'uz',
    req,
    context,
    data: {
      tracks: tracks.map((t) => ({
        icon: t.icon,
        name: t.name.uz,
        description: t.description.uz,
        exams: t.exams.map((e) => ({ subject: e.uz })),
      })),
    },
  })

  for (const locale of locales.filter((l) => l !== 'uz')) {
    await payload.updateGlobal({
      slug: 'home-page',
      locale,
      req,
      context,
      data: {
        tracks: created.tracks?.map((row, i) => ({
          id: row.id,
          icon: row.icon,
          name: tracks[i].name[locale],
          description: tracks[i].description[locale],
          exams: row.exams?.map((exam, j) => ({ id: exam.id, subject: tracks[i].exams[j][locale] })),
        })),
      },
    })
  }
  return true
}
