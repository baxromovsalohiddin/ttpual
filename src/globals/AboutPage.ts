import type { GlobalConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidate'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About page',
  admin: { group: 'Pages' },
  access: { read: anyone, update: isStaff },
  fields: [
    { name: 'intro', type: 'textarea', required: true, localized: true },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Drag a photo here, or click Create New to upload one. Any size works: it is cropped to fit automatically.' } },
    { name: 'content', type: 'richText', localized: true },
    {
      name: 'values',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'text', type: 'textarea', required: true, localized: true },
      ],
    },
    {
      name: 'timeline',
      label: 'History',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'year', type: 'text', required: true, admin: { width: '20%' } },
            { name: 'text', type: 'text', required: true, localized: true, admin: { width: '80%' } },
          ],
        },
      ],
    },
    {
      name: 'leadership',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
            { name: 'position', type: 'text', required: true, localized: true, admin: { width: '50%' } },
          ],
        },
        { name: 'photo', type: 'upload', relationTo: 'media', admin: { description: 'Drag a photo here, or click Create New. It is shown as a portrait (4:5), so keep the face near the middle or set the focal point.' } },
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
