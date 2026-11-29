import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'

// 1x1 transparent PNG
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64')

let payload: Payload
const created: number[] = []

describe('Volunteer certificates', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    for (const id of created) {
      await payload.delete({ collection: 'volunteer-certificates', id, context: { disableRevalidate: true } })
    }
  })

  it('hides pending certificates and private fields from the public', async () => {
    const make = async (status: 'pending' | 'approved') => {
      const doc = await payload.create({
        collection: 'volunteer-certificates',
        data: { studentName: `Test ${status}`, grade: '10-A', activity: 'Test', status, contact: '+998 90 000 00 00' },
        file: { data: PNG, mimetype: 'image/png', name: `test-${status}-${Date.now()}.png`, size: PNG.length },
        context: { disableRevalidate: true },
      })
      created.push(doc.id)
      return doc
    }
    const pending = await make('pending')
    const approved = await make('approved')

    const { docs } = await payload.find({
      collection: 'volunteer-certificates',
      overrideAccess: false,
      where: { id: { in: [pending.id, approved.id] } },
    })

    expect(docs.map((d) => d.id)).toEqual([approved.id])
    expect(docs[0].contact).toBeUndefined()
  })

  it('does not let anonymous visitors create certificates through the API', async () => {
    await expect(
      payload.create({
        collection: 'volunteer-certificates',
        overrideAccess: false,
        data: { studentName: 'Anon', grade: '10', activity: 'x', status: 'approved' },
        file: { data: PNG, mimetype: 'image/png', name: 'anon.png', size: PNG.length },
      }),
    ).rejects.toThrow()
  })
})

describe('Media uploads', () => {
  it('fills the description from the file name when it is left empty', async () => {
    payload ??= await getPayload({ config: await config })
    const doc = await payload.create({
      collection: 'media',
      data: {},
      file: { data: PNG, mimetype: 'image/png', name: `IMG_2024-robotics_fair-${Date.now()}.png`, size: PNG.length },
      context: { disableRevalidate: true },
    })
    try {
      expect(doc.alt).toBe('Robotics fair')
    } finally {
      await payload.delete({ collection: 'media', id: doc.id, context: { disableRevalidate: true } })
    }
  })
})
