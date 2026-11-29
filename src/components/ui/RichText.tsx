import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'

import { cn } from '@/lib/utils'

export function RichText({ data, className }: { data: unknown; className?: string }) {
  if (!data || typeof data !== 'object' || !('root' in data)) return null
  return (
    <LexicalRichText
      data={data as SerializedEditorState}
      className={cn(
        'prose prose-lg max-w-none prose-slate prose-headings:font-serif prose-headings:text-navy-900 prose-a:text-accent-600 prose-img:aspect-[3/2] prose-img:w-full prose-img:rounded-xl prose-img:object-cover',
        className,
      )}
    />
  )
}
