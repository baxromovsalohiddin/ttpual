import type { Access, FieldAccess, Where } from 'payload'

import type { User } from '@/payload-types'

type Role = NonNullable<User['role']>

const hasRole = (user: unknown, roles: Role[]): boolean =>
  Boolean(user && typeof user === 'object' && 'role' in user && roles.includes((user as User).role as Role))

/** Only administrators. */
export const isAdmin: Access = ({ req: { user } }) => hasRole(user, ['admin'])

export const isAdminField: FieldAccess = ({ req: { user } }) => hasRole(user, ['admin'])

/** Any signed-in staff member (admin or editor). */
export const isStaff: Access = ({ req: { user } }) => hasRole(user, ['admin', 'editor'])

export const isStaffField: FieldAccess = ({ req: { user } }) => hasRole(user, ['admin', 'editor'])

/** Admins can manage everyone, other users only themselves. */
export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (hasRole(user, ['admin'])) return true
  if (user) return { id: { equals: user.id } }
  return false
}

/** Staff see drafts, the public sees only published documents. */
export const publishedOrStaff: Access = ({ req: { user } }) => {
  if (hasRole(user, ['admin', 'editor'])) return true
  const published: Where = { _status: { equals: 'published' } }
  return published
}

export const anyone: Access = () => true

/** Who may open the admin panel at /admin. */
export const canAccessAdmin = ({ req: { user } }: { req: { user: unknown } }): boolean => hasRole(user, ['admin', 'editor'])
