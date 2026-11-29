import type { ReactNode } from 'react'

/** Title band at the top of every inner page. */
export function PageHeader({ title, lead, eyebrow, children }: { title: string; lead?: string | null; eyebrow?: ReactNode; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-navy-900 text-white">
      <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="container-site relative py-16 sm:py-20">
        {eyebrow && <div className="mb-4 text-sm text-navy-200">{eyebrow}</div>}
        <h1 className="max-w-3xl text-4xl leading-tight font-semibold text-white sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200">{lead}</p>}
        {children}
      </div>
    </header>
  )
}
