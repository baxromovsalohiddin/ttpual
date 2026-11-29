import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ProjectCard } from '@/components/cards/ProjectCard'
import { Section } from '@/components/ui/Section'
import { PageHeader } from '@/components/ui/PageHeader'
import { PROJECT_CATEGORIES } from '@/collections/Projects'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/metadata'
import { getProjects } from '@/lib/queries'
import { cn } from '@/lib/utils'

type Category = (typeof PROJECT_CATEGORIES)[number]
type Props = { params: Promise<{ locale: Locale }>; searchParams: Promise<{ category?: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projects' })
  return pageMetadata({ locale, path: '/projects', title: t('title'), description: t('lead') })
}

export default async function ProjectsPage({ params, searchParams }: Props) {
  const { locale } = await params
  const { category: requested } = await searchParams
  setRequestLocale(locale)

  const category = PROJECT_CATEGORIES.includes(requested as Category) ? (requested as Category) : undefined
  const [all, t, common] = await Promise.all([getProjects({ locale }), getTranslations('projects'), getTranslations('common')])
  const projects = category ? all.filter((p) => p.category === category) : all
  // Only offer filters for categories that actually have projects.
  const available = PROJECT_CATEGORIES.filter((c) => all.some((p) => p.category === c))

  const chip = (active: boolean) =>
    cn(
      'inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors',
      active ? 'bg-navy-900 text-white' : 'bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-navy-50',
    )

  return (
    <>
      <PageHeader title={t('title')} lead={t('lead')} />
      <Section>
        {available.length > 1 && (
          <nav aria-label={t('category')} className="mb-10 flex flex-wrap gap-2">
            <Link href="/projects" scroll={false} className={chip(!category)} aria-current={!category ? 'page' : undefined}>
              {common('all')} <span className="ml-1.5 opacity-60">{all.length}</span>
            </Link>
            {available.map((c) => (
              <Link key={c} href={`/projects?category=${c}`} scroll={false} className={chip(category === c)} aria-current={category === c ? 'page' : undefined}>
                {t(`categories.${c}`)}
              </Link>
            ))}
          </nav>
        )}

        {projects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-navy-50 p-10 text-center text-slate-600">{t('empty')}</p>
        )}
      </Section>
    </>
  )
}
