import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

import type { Media } from '@/payload-types'
import { type Locale, localeTags } from '@/i18n/locales'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

export function formatDate(value: string | null | undefined, locale: Locale, options?: Intl.DateTimeFormatOptions) {
  if (!value) return ''
  return new Intl.DateTimeFormat(localeTags[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Tashkent',
    ...options,
  }).format(new Date(value))
}

/** Narrow a Payload relationship (id or populated doc) to a populated media document. */
export function asMedia(value: unknown): Media | null {
  return value && typeof value === 'object' && 'url' in value ? (value as Media) : null
}

export function telHref(phone: string | null | undefined) {
  return `tel:${(phone ?? '').replace(/[^\d+]/g, '')}`
}

/** Accepts a full URL or a bare handle and returns a link. */
export function socialHref(network: 'telegram' | 'instagram' | 'facebook' | 'youtube', value: string) {
  if (/^https?:\/\//.test(value)) return value
  const handle = value.replace(/^@/, '')
  const base = {
    telegram: 'https://t.me/',
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/@',
  }[network]
  return base + handle
}

export function youTubeEmbed(url: string | null | undefined) {
  if (!url) return null
  const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null
}
