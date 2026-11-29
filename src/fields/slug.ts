import type { Field } from 'payload'

import { slugify } from '@/lib/slugify'

/**
 * Shared, non-localized slug field. Filled from the title on first save
 * (in whichever language the editor writes first) and editable afterwards.
 */
export const slugField = (sourceField = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique: true,
  admin: {
    position: 'sidebar',
    description: 'Used in the page address. Filled automatically from the title.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.trim()) return slugify(value)
        const source = data?.[sourceField]
        if (typeof source === 'string' && source.trim()) return slugify(source)
        return value
      },
    ],
  },
})
