'use server'

import { CERTIFICATE_MAX_BYTES, CERTIFICATE_MIME_TYPES } from '@/collections/VolunteerCertificates'
import { getPayloadClient } from '@/lib/payload'

export type CertificateFormState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; error: 'required' | 'file' | 'consent' | 'server' }

const text = (formData: FormData, key: string, max = 200) => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/** Checks the first bytes so a renamed file cannot pass as a PDF or image. */
function hasValidSignature(bytes: Uint8Array, mimeType: string) {
  const starts = (...sig: number[]) => sig.every((b, i) => bytes[i] === b)
  switch (mimeType) {
    case 'application/pdf':
      return starts(0x25, 0x50, 0x44, 0x46) // %PDF
    case 'image/png':
      return starts(0x89, 0x50, 0x4e, 0x47)
    case 'image/jpeg':
      return starts(0xff, 0xd8, 0xff)
    case 'image/webp':
      return starts(0x52, 0x49, 0x46, 0x46) && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
    default:
      return false
  }
}

const safeFilename = (name: string) => {
  const dot = name.lastIndexOf('.')
  const ext = dot > -1 ? name.slice(dot).toLowerCase().replace(/[^.a-z0-9]/g, '') : ''
  return `certificate-${Date.now()}${ext}`
}

export async function submitCertificate(_prev: CertificateFormState, formData: FormData): Promise<CertificateFormState> {
  // Honeypot: real visitors never see or fill this field.
  if (text(formData, 'website')) return { status: 'success' }

  const studentName = text(formData, 'studentName', 120)
  const grade = text(formData, 'grade', 20)
  const activity = text(formData, 'activity', 200)
  const organization = text(formData, 'organization', 200)
  const contact = text(formData, 'contact', 100)
  const issueDate = text(formData, 'issueDate', 10)
  const hoursRaw = Number.parseInt(text(formData, 'hours', 6), 10)
  const opportunityId = Number.parseInt(text(formData, 'opportunity', 12), 10)
  const file = formData.get('file')

  if (!studentName || !grade || !activity) return { status: 'error', error: 'required' }
  if (formData.get('consent') !== 'on') return { status: 'error', error: 'consent' }
  if (!(file instanceof File) || file.size === 0 || file.size > CERTIFICATE_MAX_BYTES || !CERTIFICATE_MIME_TYPES.includes(file.type)) {
    return { status: 'error', error: 'file' }
  }

  const data = Buffer.from(await file.arrayBuffer())
  if (!hasValidSignature(data, file.type)) return { status: 'error', error: 'file' }

  try {
    const payload = await getPayloadClient()

    let opportunity: number | undefined
    if (Number.isFinite(opportunityId)) {
      const found = await payload.find({
        collection: 'volunteer-opportunities',
        where: { and: [{ id: { equals: opportunityId } }, { _status: { equals: 'published' } }] },
        limit: 1,
        depth: 0,
      })
      opportunity = found.docs[0]?.id
    }

    await payload.create({
      collection: 'volunteer-certificates',
      overrideAccess: true,
      data: {
        studentName,
        grade,
        activity,
        organization: organization || undefined,
        contact: contact || undefined,
        hours: Number.isFinite(hoursRaw) && hoursRaw >= 0 && hoursRaw <= 1000 ? hoursRaw : undefined,
        issueDate: /^\d{4}-\d{2}-\d{2}$/.test(issueDate) ? new Date(issueDate).toISOString() : undefined,
        opportunity,
        status: 'pending',
      },
      file: { data, mimetype: file.type, name: safeFilename(file.name), size: file.size },
    })

    return { status: 'success' }
  } catch (error) {
    const payload = await getPayloadClient()
    payload.logger.error({ err: error, msg: 'Certificate submission failed' })
    return { status: 'error', error: 'server' }
  }
}
