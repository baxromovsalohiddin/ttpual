import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/**
 * Content is cached by Next.js. When editors change anything in the admin panel
 * we purge the whole public site so the change shows up immediately.
 * Scripts (seed, migrations) pass `context.disableRevalidate` because they run outside Next.js.
 */
function purge(context: Record<string, unknown>, logger: { warn: (msg: string) => void }) {
  if (context.disableRevalidate) return
  try {
    revalidatePath('/', 'layout')
  } catch (error) {
    logger.warn(`Revalidation skipped: ${(error as Error).message}`)
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  purge(req.context, req.payload.logger)
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  purge(req.context, req.payload.logger)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  purge(req.context, req.payload.logger)
  return doc
}
