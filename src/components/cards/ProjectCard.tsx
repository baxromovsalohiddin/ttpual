import { getTranslations } from 'next-intl/server'

import type { Project } from '@/payload-types'
import { Link } from '@/i18n/navigation'

import { Award, Users } from '../ui/Icons'
import { MediaImage } from '../ui/MediaImage'
import { Badge } from '../ui/Badge'

export async function ProjectCard({ project }: { project: Project }) {
  const t = await getTranslations('projects.categories')
  const team = project.students?.length ?? 0

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5">
      <div className="relative">
        <MediaImage media={project.cover} className="aspect-[3/2]" />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge tone="light">{t(project.category)}</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl leading-snug font-semibold">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-slate-600">{project.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
          <span>{project.year}</span>
          {team > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <Users width={16} /> {team}
            </span>
          )}
          {project.award && (
            <span className="inline-flex items-center gap-1.5 text-navy-700">
              <Award width={16} /> <span className="line-clamp-1">{project.award}</span>
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
