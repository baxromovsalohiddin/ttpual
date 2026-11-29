import type { SiteSetting } from '@/payload-types'
import { socialHref, telHref } from '@/lib/utils'

import { Instagram, Mail, MapPin, Phone, Telegram } from '../ui/Icons'
import { Brand } from './Brand'
import { LocaleSwitcher } from './LocaleSwitcher'
import { MainNav } from './MainNav'

export function Header({ settings }: { settings: SiteSetting }) {
  return (
    <>
      <div className="bg-navy-950 text-[13px] text-navy-200">
        <div className="container-site flex h-10 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-5">
            <a href={telHref(settings.phone)} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone width={14} /> {settings.phone}
            </a>
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="hidden items-center gap-1.5 hover:text-white lg:inline-flex">
                <Mail width={14} /> {settings.email}
              </a>
            )}
            <span className="hidden min-w-0 items-center gap-1.5 truncate md:inline-flex">
              <MapPin width={14} className="shrink-0" /> <span className="truncate">{settings.address}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            {settings.social?.telegram && (
              <a href={socialHref('telegram', settings.social.telegram)} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="hidden hover:text-white sm:block">
                <Telegram width={16} />
              </a>
            )}
            {settings.social?.instagram && (
              <a href={socialHref('instagram', settings.social.instagram)} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hidden hover:text-white sm:block">
                <Instagram width={16} />
              </a>
            )}
            <LocaleSwitcher />
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white [--header-height:76px]">
        <div className="container-site flex h-[var(--header-height)] items-center justify-between gap-6">
          <Brand />
          <MainNav admissionUrl={settings.admissionUrl} />
        </div>
      </header>
    </>
  )
}
