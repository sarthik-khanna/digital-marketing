# Growthline: digital marketing agency website

Next.js 16 (App Router) + Tailwind CSS v4 + shadcn, built with components from
Aceternity UI (base), Vengeance UI and Skiper UI (free tier).

## Monorepo layout (pnpm)

```
apps/web          the website and its admin (www.techdigitalmarketer.com)
apps/e-sign       the e-sign app, served by the website at /e-sign
packages/shared   Neon client, password hashing, Resend email
packages/esign-core  plans, agreement, PDF, email and database access for e-sign
```

Uses pnpm workspaces (`pnpm-workspace.yaml`). Put your environment variables in one
`.env.local` at the repo root; both apps read it.

```bash
pnpm install
pnpm dev             # both apps: website on :3000, e-sign on :3001
pnpm dev:web         # website only, http://localhost:3000
pnpm dev:e-sign      # e-sign only (open it through the website at http://localhost:3000/e-sign)
pnpm build           # production build of the website
pnpm build:esign     # production build of the e-sign app
pnpm lint            # lint both apps
pnpm test            # unit tests for packages/esign-core
pnpm db:setup        # create or update the database tables (existing data untouched)
pnpm admin:add name@example.com   # add an admin (password typed at a hidden prompt)
```

Add a dependency to one app with `pnpm --filter @tdm/web add <package>` (or `@tdm/e-sign`).

## E-Sign app (`/e-sign`)

`apps/e-sign` is a separate Next.js app that the website serves at `/e-sign` (Next.js
multi-zones). Clients sign up or sign in (with "forgot password" by email), choose a 3-month
(A$399) or 12-month (A$799) plan, then read and e-sign their agreement. The signed PDF is
stored, emailed to them, and listed for admins at `/admin/e-sign`.

## Deploying (Vercel)

Two Vercel projects from this one repo, both installing with pnpm from the root `pnpm-lock.yaml`:

| Project | Root Directory |
| --- | --- |
| Website | `apps/web` |
| E-sign | `apps/e-sign` |

Keep "Include files outside the root directory in the Build Step" switched on (the default),
since both apps use `packages/`. Both need `DATABASE_URL`, `RESEND_API_KEY` and
`RESEND_FROM_EMAIL`; the website also needs `ESIGN_URL` (the e-sign project's URL, for example
`https://tdm-esign.vercel.app`).

## Pages (paths below are inside `apps/web`)

| Route | File |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/seo`, `/ppc`, `/performance-marketing`, `/meta-ads` | `src/app/<route>/page.tsx` (shared template `src/components/sections/service-page.tsx`) |
| `/about` | `src/app/about/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |

Also generated: `/sitemap.xml`, `/robots.txt` and a 404 page. Every page is prerendered
as static HTML. The live domain (`https://www.techdigitalmarketer.com`) is `url` in
`src/lib/site.ts`; canonical URLs, the sitemap, robots.txt and reset links all use it.

## Make it the client's

- Brand name, nav, contact details: `src/lib/site.ts` ("Growthline" is a placeholder)
- All copy, client names, stats, testimonials and team: `src/lib/content.ts`.
  **Everything in it is placeholder content. Replace it with real, verifiable material.**
- Colours and fonts: `src/app/globals.css` (tokens) and `src/app/layout.tsx` (fonts)
- Client logos: swap the text `Wordmark` in `src/components/sections/clients.tsx` for real SVGs

## Contact form

`src/app/actions.ts` validates the form and POSTs JSON to the URL in the
`CONTACT_WEBHOOK_URL` environment variable (Zapier, Make, a CRM form endpoint,
Slack, etc.). Until it is set, the form tells visitors to email instead of
pretending the message was sent. Put it in `.env.local`:

```
CONTACT_WEBHOOK_URL=https://...
```

## UI libraries and slash commands

Registries are configured in `apps/web/components.json`. Claude Code slash commands live in
`.claude/commands/`:

| Command | What it does |
| --- | --- |
| `/ui-libraries <what to build>` | Full workflow for building with the three libraries |
| `/aceternity <slug>` | Install an Aceternity UI component |
| `/vengeance <slug>` | Install a Vengeance UI component |
| `/skiper <number>` | Install a free Skiper UI component |
| `/add-section <name>` | Plan and build one new home-page section |

Skiper UI's free components require attribution (kept in the footer). Pro
components need a licence key and are not used here.
