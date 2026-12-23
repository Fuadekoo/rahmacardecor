# Rahma Car Decor

Business website and admin for Rahma Car Decor, a car decoration and protection studio in Addis Ababa. Built with Next.js (App Router), TypeScript, Tailwind CSS and shadcn/ui.

## Run it

Needs Node.js 22.18 or newer.

```bash
npm install
cp .env.example .env.local
npm run admin:create -- you@example.com   # asks for a password
npm run dev
```

The site is at http://localhost:3000 and the admin at http://localhost:3000/admin. The database is created and filled with starting content the first time you run `dev` or `build`.

## Drafts and preview

Services, gallery projects and contact details came from the existing rahmacardecor.com and start **published**. Product categories and products are suggestions with stock photos. A new database publishes them too, so correct or delete anything you do not sell. Branches start as **drafts**.

| `SHOW_DRAFT_CONTENT` | Visitors see | Search engines |
| --- | --- | --- |
| `false` or unset | Published items only | Allowed |
| `true` | Drafts too, with "To confirm" notes | Blocked |

The setting is read at build time: rebuild after changing it.

## Before launch

1. Sign in to `/admin` and work through the checklist on the Overview page.
2. Correct and publish the products you sell, and delete the rest.
3. Set `SITE_URL` to the real address and `SHOW_DRAFT_CONTENT=false`, then `npm run build`.

## Hosting

- **Server with a disk** (VPS, Docker volume): the default SQLite file at `data/rahma.db` works. Back up the `data` folder, which also holds uploaded photos.
- **Serverless** (Vercel and similar): the disk is read-only. Without a hosted database the public pages show the starting content, but the admin and the contact form cannot save. Create a hosted libSQL database such as Turso, set `DATABASE_URL` and `DATABASE_AUTH_TOKEN`, and redeploy.

Serve the site over HTTPS: the admin session cookie requires it in production. Rate limits use `X-Forwarded-For`, so make sure your proxy sets that header.

## Where things are

| Path | Contents |
| --- | --- |
| `app/(site)` | Public pages |
| `app/admin` | Admin pages, all behind sign-in |
| `components/site`, `components/admin`, `components/ui` | Public, admin and shadcn/ui components |
| `lib/content.ts` | Cached queries for public pages |
| `lib/admin/resources.ts` | Defines every admin form. Add a field here and a column in `lib/db/schema.ts` |
| `lib/admin/actions.ts` | Server actions. Each one checks the session and validates input |
| `lib/settings-defaults.ts`, `lib/db/seed.ts` | Starting content |
| `docs/PHOTO_CREDITS.md` | Sources of the stock photos |

## Scripts

`npm run dev`, `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`, `npm run db:setup`, `npm run admin:create -- <email>` (also resets a password).
