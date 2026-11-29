import type { CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '@/access'
import { slugField } from '@/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

export const VolunteerOpportunities: CollectionConfig = {
  slug: 'volunteer-opportunities',
  labels: { singular: 'Volunteer opportunity', plural: 'Volunteer opportunities' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'availability', 'startDate', 'hours', '_status'],
    group: 'Volunteering network',
  },
  defaultSort: '-startDate',
  versions: { drafts: true, maxPerDoc: 10 },
  access: {
    read: publishedOrStaff,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'description', type: 'textarea', required: true, localized: true },
    {
      type: 'row',
      fields: [
        { name: 'organizer', type: 'text', localized: true, admin: { width: '50%' } },
        { name: 'location', type: 'text', localized: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'startDate', type: 'date', admin: { width: '33%', date: { pickerAppearance: 'dayOnly' } } },
        { name: 'endDate', type: 'date', admin: { width: '33%', date: { pickerAppearance: 'dayOnly' } } },
        {
          name: 'hours',
          label: 'Volunteer hours',
          type: 'number',
          min: 0,
          admin: { width: '33%' },
        },
      ],
    },
    { name: 'contact', type: 'text', admin: { description: 'Who students should contact (Telegram, phone or teacher name).' } },
    slugField(),
    {
      name: 'availability',
      type: 'select',
      required: true,
      defaultValue: 'open',
      options: [
        { label: 'Open for students', value: 'open' },
        { label: 'Completed', value: 'completed' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
}
