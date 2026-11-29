import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

import config from '@/payload.config'

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))

const { submitCertificate } = await import('@/app/(frontend)/[locale]/volunteering/actions')

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64')
const idle = { status: 'idle' } as const
const marker = `Form test ${Date.now()}`

function form(overrides: Record<string, string | File | null> = {}) {
  const data = new FormData()
  const base: Record<string, string | File | null> = {
    studentName: marker,
    grade: '11-A',
    activity: 'Peer tutoring',
    hours: '12',
    consent: 'on',
    file: new File([PNG], 'cert.png', { type: 'image/png' }),
    ...overrides,
  }
  for (const [key, value] of Object.entries(base)) if (value !== null) data.set(key, value)
  return data
}

let payload: Payload

describe('certificate submission form', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    await payload.delete({ collection: 'volunteer-certificates', where: { studentName: { equals: marker } }, context: { disableRevalidate: true } })
  })

  it('stores a valid submission as pending', async () => {
    expect(await submitCertificate(idle, form())).toEqual({ status: 'success' })
    const { docs } = await payload.find({ collection: 'volunteer-certificates', where: { studentName: { equals: marker } } })
    expect(docs).toHaveLength(1)
    expect(docs[0].status).toBe('pending')
    expect(docs[0].hours).toBe(12)
  })

  it('rejects missing fields, missing consent and fake files', async () => {
    expect(await submitCertificate(idle, form({ studentName: '' }))).toEqual({ status: 'error', error: 'required' })
    expect(await submitCertificate(idle, form({ consent: null }))).toEqual({ status: 'error', error: 'consent' })
    const fake = new File([Buffer.from('not really a pdf')], 'cert.pdf', { type: 'application/pdf' })
    expect(await submitCertificate(idle, form({ file: fake }))).toEqual({ status: 'error', error: 'file' })
  })

  it('silently drops bot submissions', async () => {
    const before = await payload.count({ collection: 'volunteer-certificates' })
    expect(await submitCertificate(idle, form({ website: 'spam.example' }))).toEqual({ status: 'success' })
    expect((await payload.count({ collection: 'volunteer-certificates' })).totalDocs).toBe(before.totalDocs)
  })
})
