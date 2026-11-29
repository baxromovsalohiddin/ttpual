import type { GlobalConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: isStaff },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contacts',
          fields: [
            { name: 'address', type: 'text', required: true, localized: true },
            {
              name: 'plusCode',
              type: 'text',
              admin: { description: 'Google Maps Plus Code, e.g. 962F+JM3 Tashkent.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text', required: true, admin: { width: '50%' } },
                { name: 'email', type: 'email', admin: { width: '50%' } },
              ],
            },
            { name: 'workingHours', type: 'text', localized: true },
            {
              name: 'mapQuery',
              type: 'text',
              admin: { description: 'What the contacts map should point to (address or Plus Code).' },
            },
          ],
        },
        {
          label: 'Social networks',
          name: 'social',
          fields: [
            { name: 'telegram', type: 'text' },
            { name: 'instagram', type: 'text' },
            { name: 'facebook', type: 'text' },
            { name: 'youtube', type: 'text' },
          ],
        },
        {
          label: 'Admissions',
          fields: [
            {
              name: 'admissionUrl',
              label: 'Online application link',
              type: 'text',
              required: true,
              admin: { description: 'The state portal where families submit applications.' },
            },
            { name: 'admissionNote', type: 'textarea', localized: true },
          ],
        },
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
