import Image from 'next/image'

import type { Media } from '@/payload-types'
import { asMedia, cn } from '@/lib/utils'

type Size = 'thumbnail' | 'card' | 'hero'

/**
 * Renders an image from the media library, or a branded placeholder
 * when no image has been uploaded yet.
 */
export function MediaImage({
  media,
  size = 'card',
  className,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  priority,
}: {
  media: Media | number | null | undefined
  size?: Size
  className?: string
  sizes?: string
  priority?: boolean
}) {
  const doc = asMedia(media)
  const src = doc?.sizes?.[size]?.url || doc?.url

  if (!doc || !src) return <ImagePlaceholder className={className} />

  return (
    <div className={cn('relative overflow-hidden bg-navy-100', className)}>
      <Image
        src={src}
        alt={doc.alt || ''}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={doc.mimeType === 'image/svg+xml'}
        className="object-cover"
        style={{ objectPosition: `${doc.focalX ?? 50}% ${doc.focalY ?? 50}%` }}
      />
    </div>
  )
}

export function ImagePlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn('relative grid place-items-center overflow-hidden bg-gradient-to-br from-navy-800 to-navy-950', className)} aria-hidden>
      <div className="bg-grid absolute inset-0" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/shield.png" alt="" className="relative w-14 opacity-25 brightness-0 invert" />
    </div>
  )
}
