import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ProjectCard } from '@/components/cards/ProjectCard'
import { Badge } from '@/components/ui/Badge'
import { ArrowLeft, Award, ExternalLink } from '@/components/ui/Icons'
import { MediaImage } from '@/components/ui/MediaImage'
import { RichText } from '@/components/ui/RichText'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/metadata'
import { getProjectBySlug, getProjects } from '@/lib/queries'
import { asMedia, youTubeEmbed } from '@/lib/utils'

export const revalidate = 300

type Props = { params: Promise<{ locale: Locale; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const project = await getProjectBySlug(slug, locale)
  if (!project) return {}
  const cover = asMedia(project.cover)
  return pageMetadata({ locale, path: `/projects/${slug}`, title: project.title, description: project.summary, image: cover?.sizes?.card?.url ?? cover?.url })
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const project = await getProjectBySlug(slug, locale)
  if (!project) notFound()

  const [t, more] = await Promise.all([getTranslations('projects'), getProjects({ locale, category: project.category, excludeId: project.id, limit: 3 })])
  const video = youTubeEmbed(project.videoUrl)
  const gallery = (project.gallery ?? []).map(asMedia).filter((m) => m !== null)

  return (
    <article>
      <header className="bg-navy-900 text-white">
        <div className="container-site grid gap-10 py-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-20">
          <div>
            <Link href="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-navy-200 hover:text-white">
              <ArrowLeft width={16} /> {t('title')}
            </Link>
            <div className="mb-5 flex flex-wrap gap-2">
              <Badge tone="light">{t(`categories.${project.category}`)}</Badge>
              <Badge className="bg-white/10 ring-1 ring-white/15">{project.year}</Badge>
            </div>
            <h1 className="text-4xl leading-tight font-semibold text-white sm:text-5xl">{project.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-navy-200">{project.summary}</p>
            {project.award && (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/15">
                <Award width={16} /> {project.award}
              </p>
            )}
          </div>
          <MediaImage media={project.cover} size="hero" priority sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[3/2] rounded-3xl ring-1 ring-white/10" />
        </div>
      </header>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <div className="min-w-0">
            <RichText data={project.content} />

            {video && (
              <div className="mt-12">
                <h2 className="mb-5 text-2xl font-semibold">{t('video')}</h2>
                <div className="aspect-video overflow-hidden rounded-2xl bg-navy-950">
                  <iframe src={video} title={project.title} className="size-full" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
              </div>
            )}

            {gallery.length > 0 && (
              <div className="mt-12">
                <h2 className="mb-5 text-2xl font-semibold">{t('gallery')}</h2>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {gallery.map((image) => (
                    <a key={image.id} href={image.url ?? '#'} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl">
                      <MediaImage media={image} size="thumbnail" sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[3/2] transition-transform hover:scale-105" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="h-fit space-y-8 rounded-2xl bg-navy-50 p-7 lg:sticky lg:top-28">
            {project.students && project.students.length > 0 && (
              <div>
                <h2 className="mb-4 font-sans text-xs font-semibold tracking-wider text-slate-500 uppercase">{t('team')}</h2>
                <ul className="space-y-3">
                  {project.students.map((s, i) => (
                    <li key={s.id ?? i} className="flex items-center gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-900 text-sm font-semibold text-white">{s.name.charAt(0)}</span>
                      <span>
                        <span className="block font-medium text-navy-900">{s.name}</span>
                        {s.grade && <span className="block text-sm text-slate-500">{s.grade}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.mentor && (
              <div>
                <h2 className="mb-2 font-sans text-xs font-semibold tracking-wider text-slate-500 uppercase">{t('supervisor')}</h2>
                <p className="font-medium text-navy-900">{project.mentor}</p>
              </div>
            )}
            {project.links && project.links.length > 0 && (
              <div>
                <h2 className="mb-3 font-sans text-xs font-semibold tracking-wider text-slate-500 uppercase">{t('links')}</h2>
                <ul className="space-y-2">
                  {project.links.map((link, i) => (
                    <li key={link.id ?? i}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-accent-600 hover:underline">
                        {link.label} <ExternalLink width={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Section>

      {more.length > 0 && (
        <Section tone="muted">
          <SectionHeader title={t('more')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </Section>
      )}
    </article>
  )
}
