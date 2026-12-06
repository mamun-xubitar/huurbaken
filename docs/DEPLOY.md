# Deploying Huurbaken to Vercel — step by step

This guide deploys the project (Next.js 16, Prisma 7, PostgreSQL) to Vercel with a hosted PostgreSQL database and ends with a live HTTPS link. A Persian version is in [DEPLOY.fa.md](./DEPLOY.fa.md).

## 0. Prerequisites

- A [GitHub](https://github.com) account and a [Vercel](https://vercel.com) account (sign in with GitHub).
- `pnpm lint`, `pnpm typecheck` and `pnpm build` pass locally.
- Optional: a [MailerSend](https://www.mailersend.com) account. The site and the admin inbox work without it.

## 1. Push the code to GitHub

```bash
git status
git log --oneline -5
```

To use a new repository (suggested name: `huurbaken`), create an empty repo on GitHub (no README), then:

```bash
git remote set-url origin https://github.com/<USERNAME>/huurbaken.git
git push -u origin main
```

`.env` is git-ignored and must never be pushed. Only `.env.example` lives in the repository.

## 2. Create the PostgreSQL database

Easiest: **Neon** through Vercel.

1. Vercel → **Storage** (or **Marketplace**) → **Neon** → **Create Database**.
2. Name it `huurbaken` and pick the nearest region (for example Frankfurt).
3. Copy both connection strings:
   - **Pooled connection** → use for `DATABASE_URL`
   - **Direct (unpooled) connection** → use for `DIRECT_URL`

If you only have one URL, use it for both. The URL should end with `?sslmode=require`.

## 3. Import the project into Vercel

1. Vercel → **Add New… → Project** → select the `huurbaken` repo → **Import**.
2. Settings:
   - **Framework Preset:** Next.js
   - **Root Directory:** repository root
   - **Build Command:** enable Override and enter `pnpm vercel-build`
   - **Install Command:** default (`pnpm install`)
   - **Node.js Version:** 22.x (Settings → General)

`pnpm vercel-build` runs `prisma migrate deploy` (creates the tables) and then `next build`.

## 4. Environment variables

Add these on the import screen or later under **Settings → Environment Variables** (Production, and Preview if you use it):

| Name                      | Value                                                                 | Required |
| ------------------------- | --------------------------------------------------------------------- | -------- |
| `DATABASE_URL`            | Pooled database URL                                                   | yes      |
| `DIRECT_URL`              | Direct database URL                                                   | yes      |
| `AUTH_SECRET`             | Output of `openssl rand -base64 32`                                   | yes      |
| `AUTH_URL`                | `https://<project-name>.vercel.app` (guess now, correct it in step 6) | yes      |
| `APP_URL`                 | Same value as `AUTH_URL`                                              | yes      |
| `AUTH_TRUST_HOST`         | `true`                                                                | yes      |
| `ADMIN_EMAIL`             | Administrator email (used by the seed)                                | yes      |
| `ADMIN_PASSWORD`          | Strong administrator password                                         | yes      |
| `ADMIN_NAME`              | `Huurbaken Admin`                                                     | yes      |
| `MAILERSEND_API_TOKEN`    | MailerSend token (alias: `MAILERSEND_API_KEY`)                        | no       |
| `MAILERSEND_FROM_EMAIL`   | Sender on a verified domain, e.g. `hello@your-domain.com`             | no       |
| `LEAD_NOTIFICATION_EMAIL` | Internal inbox for new-inquiry notifications                          | no       |

Generate the secret locally:

```bash
openssl rand -base64 32
```

Do **not** set `SEED_DEMO` in production: demo users share a known password.

## 5. First deployment

Click **Deploy**. The build log should contain:

- `All migrations have been successfully applied.`
- `✓ Compiled successfully` and `Generating static pages`

When it finishes, the site is live at `https://<project-name>.vercel.app`.

## 6. Set the exact AUTH_URL / APP_URL

If the final URL differs from your guess (or you attach a custom domain):

1. **Settings → Environment Variables** → set `AUTH_URL` and `APP_URL` to the final HTTPS origin.
2. **Deployments** → latest deployment → **⋯ → Redeploy**.

## 7. Create the administrator (once)

A fresh database has no admin. From your machine, using the **production direct** URL:

```bash
DATABASE_URL="postgresql://...production-direct-url..." \
ADMIN_EMAIL="you@yourdomain.com" \
ADMIN_PASSWORD="a-strong-password" \
ADMIN_NAME="Huurbaken Admin" \
pnpm db:seed
```

You should see `✔ Admin ready: you@yourdomain.com`. The command only creates the administrator: no demo data and no fake leads.

## 8. Smoke test

On the live HTTPS URL:

- [ ] `/` redirects to `/en`; `/nl` shows Dutch.
- [ ] The EN/NL switch keeps the equivalent page (`/en/faq` ↔ `/nl/veelgestelde-vragen`).
- [ ] `/en/sell`: submitting an empty form shows validation errors; `/nl/verkopen` shows them in Dutch.
- [ ] A valid submission shows the success message.
- [ ] `/login` with the admin credentials opens `/dashboard` with the enquiry count and latest enquiries.
- [ ] `/inquiries` lists the enquiry; open it and change the status New → Contacted → Closed.
- [ ] Phone (375 px), tablet and desktop layouts have no horizontal scroll; the mobile menu opens as a drawer.

## 9. Email with MailerSend (optional)

1. In MailerSend add a **Domain** and verify the DNS records (SPF, DKIM).
2. Create an **API token** with email access.
3. Set `MAILERSEND_API_TOKEN`, `MAILERSEND_FROM_EMAIL` (on the verified domain) and `LEAD_NOTIFICATION_EMAIL` in Vercel, then redeploy.

If these are unset or MailerSend fails, inquiries are still saved and appear in the admin inbox.

## 10. Troubleshooting

| Symptom                                         | Cause / fix                                                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Build fails with `P1001` / can't reach database | `DATABASE_URL` or `DIRECT_URL` is wrong; check `?sslmode=require`.                                          |
| `Invalid environment variables`                 | `DATABASE_URL`, `AUTH_SECRET` (≥ 32 chars) or another required variable is missing.                         |
| Login redirects back to `/login`                | `AUTH_URL` / `APP_URL` differ from the real domain, or `AUTH_TRUST_HOST=true` is missing; fix and redeploy. |
| `/inquiries` errors or the table is missing     | The build did not run `pnpm vercel-build`; fix the Build Command and redeploy.                              |
| Cannot sign in                                  | Step 7 (admin seed) was not run on the production database, or it pointed at the wrong database.            |
| No email arrives but the form succeeds          | Expected if the MailerSend domain is unverified; check Vercel logs. The inquiry is saved.                   |

## 11. Submission checklist for Marstark

Copy the reply from [SUBMISSION-EMAIL.md](./SUBMISSION-EMAIL.md) and fill in:

1. Live HTTPS link
2. Git repository link (public, or access granted)
3. Logo (SVG: `public/brand/huurbaken-logo.svg`, favicon: `src/app/icon.svg`), color codes and font name (Onest)

Send the email yourself; nothing in this project sends it.
