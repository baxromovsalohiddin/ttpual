import { describe, expect, it } from 'vitest'

import { slugify } from '@/lib/slugify'

describe('slugify', () => {
  it('handles Uzbek Latin letters with apostrophes', () => {
    expect(slugify('Oʻquvchilar gʻalabasi')).toBe('oquvchilar-galabasi')
  })

  it('transliterates Cyrillic', () => {
    expect(slugify('Олимпиада по физике')).toBe('olimpiada-po-fizike')
  })

  it('collapses punctuation and trims dashes', () => {
    expect(slugify('  Robotics: 1st place!  ')).toBe('robotics-1st-place')
  })
})
