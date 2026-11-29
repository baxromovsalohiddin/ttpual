import type { CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '@/access'
import { slugField } from '@/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

export const PROJECT_CATEGORIES = ['robotics', 'software', 'engineering', 'science', 'research', 'social'] as const

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Student project', plural: 'Student projects' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'year', 'featured', '_status'],
    group: 'Content',
  },
  defaultSort: '-year',
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    read: publishedOrStaff,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      localized: true,
      maxLength: 280,
      admin: { description: 'Short description shown on the project card.' },
    },
    { name: 'cover', type: 'upload', relationTo: 'media', admin: { description: 'Drag a photo here, or click Create New to upload one. Any size works: it is cropped to fit automatically.' } },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Description',
          fields: [{ name: 'content', type: 'richText', localized: true }],
        },
        {
          label: 'Team',
          fields: [
            {
              name: 'students',
              type: 'array',
              minRows: 1,
              labels: { singular: 'Student', plural: 'Students' },
              admin: { initCollapsed: true },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true, admin: { width: '60%' } },
                    { name: 'grade', label: 'Class', type: 'text', admin: { width: '40%', placeholder: '11-A' } },
                  ],
                },
              ],
            },
            { name: 'mentor', label: 'Supervisor', type: 'text' },
          ],
        },
        {
          label: 'Media & links',
          fields: [
            {
              name: 'gallery',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              admin: { description: 'Drop several photos at once here, or click Create New. Drag them to change the order.' },
            },
            {
              name: 'videoUrl',
              label: 'Video link (YouTube)',
              type: 'text',
            },
            {
              name: 'links',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true, localized: true },
                    { name: 'url', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    slugField(),
    {
      name: 'category',
      type: 'select',
      required: true,
      options: PROJECT_CATEGORIES.map((value) => ({
        label: value.charAt(0).toUpperCase() + value.slice(1),
        value,
      })),
      admin: { position: 'sidebar' },
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      min: 2010,
      max: 2100,
      defaultValue: () => new Date().getFullYear(),
      admin: { position: 'sidebar' },
    },
    {
      name: 'award',
      type: 'text',
      localized: true,
      admin: { position: 'sidebar', description: 'Optional, e.g. "1st place, city robotics olympiad".' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show on the home page.' },
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
}
