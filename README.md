# Huurbaken — Direct property enquiries

Huurbaken is a fictional German property buyer. This project is a bilingual (English/Dutch) website for owners of rented homes, with a PostgreSQL-backed inquiry inbox for administrators.

## What is included

- Responsive public pages in English and Dutch: Home, How It Works, About, FAQ, Sell Your Property, and Privacy.
- Locale routes at `/en` and `/nl`; `/` redirects to English. The language switch preserves the current page.
- Accessible property inquiry form with localized feedback, consent capture, basic spam protection, and server-side validation.
- Admin-only inquiry inbox with owner details and New / Contacted / Closed statuses.
- Optional MailerSend owner receipt and admin notification. Inquiry saving does not depend on email delivery.
- Next.js 16, React 19, Prisma 7, PostgreSQL, NextAuth v5, Tailwind CSS v4, and the existing hand-built UI kit.

## Brand kit

- **Logo:** [public/brand/huurbaken-logo.svg](./public/brand/huurbaken-logo.svg)
- **Favicon:** [src/app/icon.svg](./src/app/icon.svg)
- **Primary / deep forest:** `#173F35`
- **Secondary / evergreen:** `#2A6B5B`
- **Accent / terracotta:** `#C76F4E`
- **Background / warm ivory:** `#F7F6F0`
- **Supporting sand:** `#E5DCCB`
- **Text / ink:** `#242923`
- **Font:** Onest (self-hosted variable font; headings and body)

## Local setup

Requirements: Node.js 22.12 or newer, pnpm 11, and PostgreSQL.

```bash
pnpm install
cp .env.example .env
# Set DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_NAME in .env
# (all variables are documented in .env.example)
pnpm db:deploy
pnpm db:seed
pnpm dev
```

Open `http://localhost:3000/en`. The administrator sign-in is at `/login`. Keep local secrets in `.env`; never commit them.

## Environment variables

Copy `.env.example` to `.env` locally; on Vercel add the same names under **Settings → Environment Variables**.

| Variable                                            | Required   | Purpose                                                               |
| --------------------------------------------------- | ---------- | --------------------------------------------------------------------- |
| `DATABASE_URL`                                      | yes        | PostgreSQL connection (pooled URL on Vercel)                          |
| `DIRECT_URL`                                        | on Vercel  | Direct (non-pooled) URL used by `prisma migrate deploy`               |
| `AUTH_SECRET`                                       | yes        | Session secret, ≥ 32 chars (`openssl rand -base64 32`)                |
| `AUTH_URL`, `APP_URL`                               | production | Deployed HTTPS origin, e.g. `https://huurbaken.vercel.app`            |
| `AUTH_TRUST_HOST`                                   | production | `true` behind Vercel's proxy                                          |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`       | for seed   | Administrator created by `pnpm db:seed`                               |
| `SEED_DEMO`                                         | no         | `true` adds demo users with a known password; never use on production |
| `MAILERSEND_API_TOKEN` (alias `MAILERSEND_API_KEY`) | no         | Server-only MailerSend token                                          |
| `MAILERSEND_FROM_EMAIL`, `LEAD_NOTIFICATION_EMAIL`  | no         | Verified sender and internal notification inbox                       |

Blank or invalid optional email values simply disable email; inquiries are still saved.

## Vercel deployment

A step-by-step guide is in [docs/DEPLOY.md](./docs/DEPLOY.md) (Persian: [docs/DEPLOY.fa.md](./docs/DEPLOY.fa.md)). Summary:

1. Push the repository to GitHub and import it in Vercel (Framework: Next.js).
2. Add a PostgreSQL database (Vercel Marketplace → Neon, or any hosted Postgres) and set `DATABASE_URL` and `DIRECT_URL`.
3. Set the environment variables above (at minimum `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `AUTH_URL`, `APP_URL`, `AUTH_TRUST_HOST`).
4. Set the **Build Command** to `pnpm vercel-build` (runs `pnpm db:deploy`, then `pnpm build`).
5. After the first deployment create the administrator once from your machine, pointing at the production database:

   ```bash
   DATABASE_URL="<production url>" ADMIN_EMAIL="you@yourdomain.com" ADMIN_PASSWORD="<strong password>" ADMIN_NAME="Huurbaken Admin" pnpm db:seed
   ```

6. Open `/en`, `/nl`, submit a test inquiry, then sign in at `/login` and check `/inquiries`.

### Optional MailerSend email

Verify a sending domain in MailerSend, create an API token, then set `MAILERSEND_API_TOKEN`, `MAILERSEND_FROM_EMAIL` and `LEAD_NOTIFICATION_EMAIL`. When unset or when MailerSend fails, inquiries still save and appear in the admin inbox. Do not use the fictional `.example` contact address as a real sender.

### Production notes

- Spam protection is a honeypot field plus an in-memory rate limit (5 submissions / minute / IP). For multi-instance production traffic swap `src/lib/rate-limit.ts` for a Redis/Upstash-backed limiter.
- The admin sign-in lives at `/login` (linked from the footer), outside the public navigation.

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

See [ARCHITECTURE.md](./ARCHITECTURE.md), [DESIGN.md](./DESIGN.md), and [AGENTS.md](./AGENTS.md) for implementation rules.
