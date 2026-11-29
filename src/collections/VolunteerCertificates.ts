import type { CollectionConfig, Where } from 'payload'

import { isStaff, isStaffField } from '@/access'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

export const CERTIFICATE_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
/** Vercel caps request bodies at 4.5 MB, so public uploads stay below that. */
export const CERTIFICATE_MAX_BYTES = 4 * 1024 * 1024

/**
 * Certificates uploaded by students through the public form on the Volunteering page.
 * Every submission starts as "pending"; only approved ones appear on the website.
 * Contact details are visible to staff only.
 */
export const VolunteerCertificates: CollectionConfig = {
  slug: 'volunteer-certificates',
  labels: { singular: 'Volunteer certificate', plural: 'Volunteer certificates' },
  admin: {
    useAsTitle: 'studentName',
    defaultColumns: ['studentName', 'grade', 'activity', 'hours', 'status', 'createdAt'],
    group: 'Volunteering network',
    listSearchableFields: ['studentName', 'activity'],
    description: 'Submissions from students. Check each certificate and set the status to Approved to publish it.',
  },
  defaultSort: '-createdAt',
  access: {
    // The public only sees approved certificates (this also protects the files themselves).
    read: ({ req: { user } }) => {
      if (user) return true
      const approved: Where = { status: { equals: 'approved' } }
      return approved
    },
    // Public submissions go through a validated server action, never the open REST API.
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  upload: {
    mimeTypes: CERTIFICATE_MIME_TYPES,
    adminThumbnail: ({ doc }) =>
      typeof doc.mimeType === 'string' && doc.mimeType.startsWith('image/') ? (doc.url as string) : null,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'studentName', label: 'Student name', type: 'text', required: true, admin: { width: '60%' } },
        { name: 'grade', label: 'Class', type: 'text', required: true, admin: { width: '40%' } },
      ],
    },
    {
      name: 'opportunity',
      type: 'relationship',
      relationTo: 'volunteer-opportunities',
      admin: { description: 'Set when the activity was organised through the network.' },
    },
    { name: 'activity', label: 'Activity', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'organization', label: 'Issued by', type: 'text', admin: { width: '50%' } },
        { name: 'hours', type: 'number', min: 0, max: 1000, admin: { width: '25%' } },
        { name: 'issueDate', type: 'date', admin: { width: '25%', date: { pickerAppearance: 'dayOnly' } } },
      ],
    },
    {
      name: 'contact',
      label: 'Phone or Telegram',
      type: 'text',
      access: { read: isStaffField },
      admin: { description: 'Visible to staff only.' },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      options: [
        { label: 'Pending review', value: 'pending' },
        { label: 'Approved', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'reviewNote',
      type: 'textarea',
      access: { read: isStaffField },
      admin: { position: 'sidebar', description: 'Internal note, not shown on the website.' },
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
}
