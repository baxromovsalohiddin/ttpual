import Image from 'next/image'

import type { Media } from '@/payload-types'
import { asMedia, cn } from '@/lib/utils'

/**
 * Renders an image from the media library, or a branded placeholder
 * when no image has been uploaded yet.
 */
export function MediaImage({
  media,
  className,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  priority,
  ratio = 3 / 2,
}: {
  media: Media | number | null | undefined
  className?: string
  sizes?: string
  priority?: boolean
  /** Narrowest width/height of the box on any screen, e.g. 4/5 for portraits. */
  ratio?: number
}) {
  const doc = asMedia(media)
  // The original (already capped at 2400px) is used so next/image can serve
  // the right width for each box. Pre-made sizes are too small when a wide
  // photo has to fill a tall box.
  const src = localPath(doc?.url)

  if (!doc || !src) return <ImagePlaceholder className={className} />

  // Logos and drawings (SVG) are shown whole instead of cropped.
  const isVector = doc.mimeType === 'image/svg+xml'

  return (
    <div className={cn('relative overflow-hidden bg-navy-100', className)}>
      <Image
        src={src}
        alt={doc.alt || ''}
        fill
        sizes={isVector ? sizes : scaleSizes(sizes, doc.width, doc.height, ratio)}
        priority={priority}
        unoptimized={isVector}
        className={isVector ? 'object-contain p-[8%]' : 'object-cover'}
        style={isVector ? undefined : { objectPosition: `${doc.focalX ?? 50}% ${doc.focalY ?? 50}%` }}
      />
    </div>
  )
}

/**
 * Payload prefixes file URLs with the server URL. Our own files are served
 * from this site, so use the path only; next/image then treats it as local
 * whichever domain the site runs on.
 */
function localPath(url: string | null | undefined): string | undefined {
  if (!url) return undefined
  const match = url.match(/^https?:\/\/[^/]+(\/api\/media\/file\/.*)$/)
  return match ? match[1] : url
}

/**
 * `sizes` describes the box width. A photo wider than its box is cropped at
 * the sides, so it needs proportionally more pixels to stay sharp.
 */
function scaleSizes(sizes: string, width?: number | null, height?: number | null, ratio = 3 / 2): string {
  if (!width || !height) return sizes
  const factor = Math.min(4, width / height / ratio)
  if (factor <= 1.05) return sizes
  return sizes
    .split(',')
    .map((part) => part.replace(/(\d+(?:\.\d+)?)(vw|px)\s*$/, (_, n, unit) => `${Math.round(Number(n) * factor)}${unit}`))
    .join(',')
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
