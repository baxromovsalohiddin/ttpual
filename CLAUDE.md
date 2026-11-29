# Notes for AI assistants

- Next.js 16 + Payload 3 in one app. Public routes live in `src/app/(frontend)/[locale]`, admin in `src/app/(payload)` (do not edit generated files there except via `pnpm generate:importmap`).
- Locales: `uz` (default, no URL prefix), `ru`, `en`. Interface strings go in all three `src/messages/*.json` files; content fields use `localized: true`.
- After changing collections/globals: `pnpm generate:types` and `pnpm migrate:create <name>`. Never edit an applied migration.
- Data access for pages goes through `src/lib/queries.ts`. Collection hooks call `revalidatePath` (skip with `context.disableRevalidate` in scripts).
- Public certificate uploads only go through the server action in `volunteering/actions.ts`; the REST API does not allow anonymous creates.
- Checks: `pnpm typecheck`, `pnpm lint`, `pnpm test` (needs Postgres from `.env`).
