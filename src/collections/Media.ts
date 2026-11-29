import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access'

/** "IMG_2024-graduation_day.jpg" -> "Graduation day" */
function altFromFilename(filename: string | null | undefined): string {
  const base = (filename || '')
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/^(img|dsc|pxl|photo|image)[-_ ]?\d*[-_ ]?/i, '')
    .replace(/[-_.]+/g, ' ')
    .replace(/\b\d{6,}\b/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!base) return 'Photo'
  return base.charAt(0).toUpperCase() + base.slice(1)
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Media library' },
  admin: {
    group: 'Content',
    description:
      'Drag photos straight onto this page or any image field. Any size or shape is fine: the site resizes, compresses and crops each photo to fit. Open a photo and click its most important spot (a face, the project) to keep it in view when cropped.',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (!data.alt || !String(data.alt).trim()) {
          data.alt = altFromFilename(data.filename)
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      label: 'Description (optional)',
      type: 'text',
      localized: true,
      admin: {
        description: 'A few words about the photo, e.g. "Students at the robotics fair". Left empty, the file name is used.',
      },
    },
  ],
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'image/svg+xml'],
    focalPoint: true,
    crop: false,
    // Huge phone photos are scaled down on upload so pages stay fast.
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
    // Sizes only scale the photo down and keep its full frame. The site crops
    // each picture to its box (3:2 cards, 4:5 portraits, 16:9 headers) around
    // the focal point, so any shape of photo fits every place it is used.
    imageSizes: [
      { name: 'thumbnail', width: 640, withoutEnlargement: true },
      { name: 'card', width: 1280, withoutEnlargement: true },
      { name: 'hero', width: 1920, withoutEnlargement: true },
    ],
    adminThumbnail: 'thumbnail',
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
}
