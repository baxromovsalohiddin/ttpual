import type { GlobalConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidate'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home page',
  admin: { group: 'Pages' },
  access: { read: anyone, update: isStaff },
  fields: [
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'eyebrow', type: 'text', localized: true },
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'subtitle', type: 'textarea', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Drag a photo here, or click Create New to upload one. Any size works: it is cropped to fit automatically.' } },
      ],
    },
    {
      name: 'stats',
      type: 'array',
      maxRows: 4,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', required: true, admin: { width: '30%', placeholder: '600+' } },
            { name: 'label', type: 'text', required: true, localized: true, admin: { width: '70%' } },
          ],
        },
      ],
    },
    {
      name: 'tracks',
      label: 'Study tracks',
      type: 'array',
      maxRows: 4,
      labels: { singular: 'Track', plural: 'Tracks' },
      admin: { description: 'Shown on the Home and About pages, including the entrance exam subjects.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true, localized: true, admin: { width: '60%' } },
            {
              name: 'icon',
              type: 'select',
              required: true,
              defaultValue: 'engineering',
              options: [
                { label: 'Engineering', value: 'engineering' },
                { label: 'Economics', value: 'economics' },
                { label: 'Science', value: 'science' },
              ],
              admin: { width: '40%' },
            },
          ],
        },
        { name: 'description', type: 'textarea', required: true, localized: true },
        {
          name: 'exams',
          label: 'Entrance exam subjects',
          type: 'array',
          minRows: 1,
          labels: { singular: 'Subject', plural: 'Subjects' },
          fields: [{ name: 'subject', type: 'text', required: true, localized: true }],
        },
      ],
    },
    {
      name: 'highlights',
      label: 'Why choose us',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'text', type: 'textarea', required: true, localized: true },
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
