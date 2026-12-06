# Huurbaken

Bilingual website for **Huurbaken**, a fictional German company that buys rented homes and buildings directly from their owners. Property owners leave their details so Huurbaken can contact them.

**Live site:** [https://huurbaken-six.vercel.app](https://huurbaken-six.vercel.app)  
**Repository:** [https://github.com/mamun-xubitar/huurbaken](https://github.com/mamun-xubitar/huurbaken)

English: [/en](https://huurbaken-six.vercel.app/en) · Dutch: [/nl](https://huurbaken-six.vercel.app/nl). The language switch keeps the current page. `/` redirects to English. All copy is original test content.

## What the site does

- Public pages in English and Dutch: Home, How it works, About, FAQ, Sell your property, and Privacy.
- Property inquiry form: property type, location or postal code, optional monthly rent, name, email, optional phone, optional notes, and privacy consent. Validation and the success state are localized. Submissions are checked on the server, with a honeypot and a rate limit.
- Inquiries are stored in PostgreSQL. Administrators review them at `/login` → `/inquiries` (New, Contacted, Closed) and see a dashboard summary.
- Optional MailerSend owner receipt and internal notification. Saving an inquiry does not depend on email delivery.
- Responsive layouts for phone, tablet, and desktop, with keyboard access and visible focus.

Stack: Next.js 16 (App Router), React 19, Prisma 7, PostgreSQL, NextAuth v5, Tailwind CSS v4, strict TypeScript. The UI kit is hand-built in `src/components/ui`.

## Brand

| Asset         | Location                                                             |
| ------------- | -------------------------------------------------------------------- |
| Logo (SVG)    | [public/brand/huurbaken-logo.svg](./public/brand/huurbaken-logo.svg) |
| Favicon (SVG) | [src/app/icon.svg](./src/app/icon.svg) — served at `/icon.svg`       |

| Role                    | Hex       |
| ----------------------- | --------- |
| Primary / deep forest   | `#173F35` |
| Secondary / evergreen   | `#2A6B5B` |
| Accent / terracotta     | `#C76F4E` |
| Background / warm ivory | `#F7F6F0` |
| Supporting sand         | `#E5DCCB` |
| Text / ink              | `#242923` |

**Font:** Onest (variable, self-hosted in `src/assets/fonts/onest-latin-variable.woff2`) for headings and body.

The mark is an original house-and-beacon monogram. Colors and type are defined as semantic tokens in `src/app/globals.css`. More detail is in [DESIGN.md](./DESIGN.md).

## Local setup

Requirements: Node.js 22.12 or newer, pnpm 11, and PostgreSQL.

```bash
pnpm install
cp .env.example .env
# Set DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_NAME
pnpm db:deploy
pnpm db:seed
pnpm dev
```

Open `http://localhost:3000/en`. Administrator sign-in is at `/login`. Keep secrets in `.env` and never commit them. Every variable is documented in `.env.example`.

## Environment variables

On Vercel, add the same names under **Settings → Environment Variables**.

| Variable                                            | Required   | Purpose                                                                |
| --------------------------------------------------- | ---------- | ---------------------------------------------------------------------- |
| `DATABASE_URL`                                      | yes        | PostgreSQL connection (pooled URL on Vercel)                           |
| `DIRECT_URL`                                        | on Vercel  | Direct (non-pooled) URL used by `prisma migrate deploy`                |
| `AUTH_SECRET`                                       | yes        | Session secret, at least 32 characters (`openssl rand -base64 32`)     |
| `AUTH_URL`, `APP_URL`                               | production | Deployed origin: `https://huurbaken-six.vercel.app`                    |
| `AUTH_TRUST_HOST`                                   | production | `true` behind Vercel’s proxy                                           |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`       | for seed   | Administrator created by `pnpm db:seed`                                |
| `SEED_DEMO`                                         | no         | `true` adds demo users with a known password; do not use in production |
| `MAILERSEND_API_TOKEN` (alias `MAILERSEND_API_KEY`) | no         | Server-only MailerSend token                                           |
| `MAILERSEND_FROM_EMAIL`, `LEAD_NOTIFICATION_EMAIL`  | no         | Verified sender and internal notification inbox                        |

Blank or invalid optional email values disable email only. Inquiries are still saved.

## Deployment

The live site is [https://huurbaken-six.vercel.app](https://huurbaken-six.vercel.app). A step-by-step guide is in [docs/DEPLOY.md](./docs/DEPLOY.md) (Persian: [docs/DEPLOY.fa.md](./docs/DEPLOY.fa.md)).

1. Import this repository in Vercel (Framework: Next.js).
2. Add PostgreSQL and set `DATABASE_URL` and `DIRECT_URL`.
3. Set the variables above. Production `AUTH_URL` and `APP_URL` are `https://huurbaken-six.vercel.app`.
4. Set the **Build Command** to `pnpm vercel-build` (`pnpm db:deploy`, then `pnpm build`).
5. After the first deployment, create the administrator once against the production database:

   ```bash
   DATABASE_URL="<production url>" ADMIN_EMAIL="you@yourdomain.com" ADMIN_PASSWORD="<strong password>" ADMIN_NAME="Huurbaken Admin" pnpm db:seed
   ```

6. Open `/en` and `/nl`, submit a test inquiry, then sign in at `/login` and check `/inquiries`.

Spam protection is a honeypot plus an in-memory rate limit (5 submissions per minute per IP). For multi-instance production traffic, replace `src/lib/rate-limit.ts` with a Redis or Upstash limiter. The admin sign-in is at `/login`, linked from the footer, outside the public navigation.

## Commands

| Command             | Purpose                                    |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Local development                          |
| `pnpm build`        | Production build                           |
| `pnpm vercel-build` | Apply migrations, then build for Vercel    |
| `pnpm lint`         | ESLint                                     |
| `pnpm format:check` | Check formatting                           |
| `pnpm typecheck`    | Generate route types and run TypeScript    |
| `pnpm db:deploy`    | Apply committed Prisma migrations          |
| `pnpm db:seed`      | Create or update the administrator account |

See [ARCHITECTURE.md](./ARCHITECTURE.md) and [AGENTS.md](./AGENTS.md) for implementation rules.
