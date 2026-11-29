export const NAV_ITEMS = [
  { href: '/', key: 'home' },
  { href: '/about', key: 'about' },
  { href: '/projects', key: 'projects' },
  { href: '/volunteering', key: 'volunteering' },
  { href: '/news', key: 'news' },
  { href: '/contacts', key: 'contacts' },
] as const

export type NavKey = (typeof NAV_ITEMS)[number]['key']

export const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
