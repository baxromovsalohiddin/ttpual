export const locales = ['uz', 'ru', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'uz'

export const localeNames: Record<Locale, string> = {
  uz: 'Oʻzbekcha',
  ru: 'Русский',
  en: 'English',
}

export const localeShort: Record<Locale, string> = { uz: 'UZ', ru: 'RU', en: 'EN' }

/** BCP 47 tags for date formatting. */
export const localeTags: Record<Locale, string> = { uz: 'uz-Latn-UZ', ru: 'ru-RU', en: 'en-GB' }
