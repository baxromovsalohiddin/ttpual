import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en } from '@payloadcms/translations/languages/en'
import { ru } from '@payloadcms/translations/languages/ru'
import { createHash } from 'crypto'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { News } from './collections/News'
import { Projects } from './collections/Projects'
import { Users } from './collections/Users'
import { VolunteerCertificates } from './collections/VolunteerCertificates'
import { VolunteerOpportunities } from './collections/VolunteerOpportunities'
import { AboutPage } from './globals/AboutPage'
import { HomePage } from './globals/HomePage'
import { SiteSettings } from './globals/SiteSettings'
import { defaultLocale, locales } from './i18n/locales'

/**
 * Signing secret for admin sessions. Set PAYLOAD_SECRET to choose one; otherwise it is derived
 * from the database URL, which is already a secret that grants full access to the data.
 */
const secret =
  process.env.PAYLOAD_SECRET ||
  (process.env.DATABASE_URL ? createHash('sha256').update(`payload:${process.env.DATABASE_URL}`).digest('hex') : '')

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' · TTPU Academic Lyceum',
      icons: [{ rel: 'icon', type: 'image/png', url: '/brand/favicon.png' }],
    },
    components: {
      graphics: {
        Logo: '@/components/admin/Logo#Logo',
        Icon: '@/components/admin/Icon#Icon',
      },
    },
  },
  i18n: {
    supportedLanguages: { en, ru },
    fallbackLanguage: 'en',
  },
  localization: {
    locales: [
      { code: 'uz', label: 'Oʻzbekcha' },
      { code: 'ru', label: 'Русский' },
      { code: 'en', label: 'English' },
    ].filter((locale) => (locales as readonly string[]).includes(locale.code)),
    defaultLocale,
    fallback: true,
  },
  collections: [News, Projects, VolunteerOpportunities, VolunteerCertificates, Media, Users],
  globals: [HomePage, AboutPage, SiteSettings],
  editor: lexicalEditor(),
  secret,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    // Files go to Vercel Blob in production; locally they are stored on disk.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true, 'volunteer-certificates': true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
})
