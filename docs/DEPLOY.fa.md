# راهنمای گام‌به‌گام استقرار Huurbaken روی Vercel

نسخهٔ انگلیسی: [DEPLOY.md](./DEPLOY.md)

این راهنما پروژه را (Next.js 16 + Prisma 7 + PostgreSQL) روی Vercel با یک دیتابیس PostgreSQL میزبانی‌شده اجرا می‌کند و در پایان لینک HTTPS زنده می‌دهد.

## ۰. پیش‌نیازها

- حساب [GitHub](https://github.com) و حساب [Vercel](https://vercel.com) (می‌توانید با GitHub وارد شوید).
- پروژه روی کامپیوتر شما اجرا می‌شود و `pnpm lint`، `pnpm typecheck`، `pnpm build` بدون خطا هستند.
- (اختیاری) حساب [MailerSend](https://www.mailersend.com) برای ایمیل. بدون آن هم سایت و صندوق ورودی ادمین کار می‌کنند.

## ۱. کامیت و ارسال کد به GitHub

۱. در ریشهٔ پروژه وضعیت را ببینید:

```bash
git status
git log --oneline -5
```

۲. اگر ریپوی جدید می‌خواهید (پیشنهاد: نام `huurbaken`)، در GitHub یک ریپوی خالی بسازید (بدون README) و remote را عوض کنید:

```bash
git remote set-url origin https://github.com/<USERNAME>/huurbaken.git
git push -u origin main
```

> فایل `.env` در `.gitignore` است و هرگز نباید push شود. فقط `.env.example` در ریپو می‌ماند.

## ۲. ساخت دیتابیس PostgreSQL

ساده‌ترین راه: **Neon** از طریق Vercel.

۱. وارد Vercel شوید → **Storage** (یا **Marketplace**) → **Neon** → **Create Database**.
۲. نام دیتابیس را `huurbaken` بگذارید و نزدیک‌ترین Region (مثلاً Frankfurt) را انتخاب کنید.
۳. دو آدرس اتصال را کپی کنید:

- **Pooled connection** ← برای `DATABASE_URL`
- **Direct (Unpooled) connection** ← برای `DIRECT_URL`

اگر فقط یک آدرس دارید، همان را برای هر دو متغیر بگذارید. آدرس باید `?sslmode=require` داشته باشد.

## ۳. Import پروژه در Vercel

۱. Vercel → **Add New… → Project** → ریپوی `huurbaken` را انتخاب و **Import** کنید.
۲. تنظیمات:

- **Framework Preset:** Next.js
- **Root Directory:** ریشه (پیش‌فرض)
- **Build Command:** گزینهٔ Override را روشن کنید و بنویسید: `pnpm vercel-build`
- **Install Command:** پیش‌فرض (`pnpm install`)
- **Node.js Version:** 22.x (در Settings → General)

> `pnpm vercel-build` اول `prisma migrate deploy` (ساخت جدول‌ها) و بعد `next build` را اجرا می‌کند.

## ۴. متغیرهای محیطی (Environment Variables)

در همان صفحهٔ Import (یا بعداً در **Settings → Environment Variables**) این‌ها را برای **Production** (و در صورت نیاز Preview) اضافه کنید:

| نام                       | مقدار                                                                  | الزامی |
| ------------------------- | ---------------------------------------------------------------------- | ------ |
| `DATABASE_URL`            | آدرس Pooled دیتابیس                                                    | بله    |
| `DIRECT_URL`              | آدرس Direct دیتابیس                                                    | بله    |
| `AUTH_SECRET`             | خروجی `openssl rand -base64 32`                                        | بله    |
| `AUTH_URL`                | `https://<نام-پروژه>.vercel.app` (فعلاً حدس بزنید، بعداً اصلاح می‌شود) | بله    |
| `APP_URL`                 | همان مقدار `AUTH_URL`                                                  | بله    |
| `AUTH_TRUST_HOST`         | `true`                                                                 | بله    |
| `ADMIN_EMAIL`             | ایمیل ادمین (برای seed)                                                | بله    |
| `ADMIN_PASSWORD`          | رمز قوی برای ادمین                                                     | بله    |
| `ADMIN_NAME`              | `Huurbaken Admin`                                                      | بله    |
| `MAILERSEND_API_TOKEN`    | توکن MailerSend                                                        | خیر    |
| `MAILERSEND_FROM_EMAIL`   | فرستندهٔ تأییدشده، مثل `hello@your-domain.com`                         | خیر    |
| `LEAD_NOTIFICATION_EMAIL` | ایمیل داخلی برای اعلان درخواست‌ها                                      | خیر    |

ساخت `AUTH_SECRET` روی کامپیوتر:

```bash
openssl rand -base64 32
```

> `SEED_DEMO` را روی production تنظیم **نکنید** (کاربران دمو رمز شناخته‌شده دارند).

## ۵. اولین Deploy

دکمهٔ **Deploy** را بزنید. در لاگ Build باید این‌ها را ببینید:

- `All migrations have been successfully applied.`
- `✓ Compiled successfully` و `Generating static pages`

وقتی تمام شد، آدرس `https://<نام-پروژه>.vercel.app` ساخته می‌شود.

## ۶. تنظیم دقیق AUTH_URL / APP_URL

اگر آدرس نهایی با حدس شما فرق داشت (یا دامنهٔ سفارشی وصل کردید):

۱. **Settings → Environment Variables** → `AUTH_URL` و `APP_URL` را روی آدرس نهایی HTTPS بگذارید.
۲. **Deployments** → آخرین Deployment → **⋯ → Redeploy**.

## ۷. ساخت کاربر ادمین (یک‌بار)

دیتابیس تازه ادمین ندارد. از روی کامپیوتر خودتان، با آدرس **production** (آدرس Direct) اجرا کنید:

```bash
DATABASE_URL="postgresql://...production-direct-url..." \
ADMIN_EMAIL="you@yourdomain.com" \
ADMIN_PASSWORD="یک-رمز-قوی" \
ADMIN_NAME="Huurbaken Admin" \
pnpm db:seed
```

باید پیام `✔ Admin ready: you@yourdomain.com` را ببینید. (این دستور فقط ادمین می‌سازد؛ داده‌ٔ آزمایشی یا لید جعلی نمی‌سازد.)

## ۸. تست نهایی (Smoke Test)

روی آدرس زندهٔ HTTPS:

- [ ] `/` به `/en` هدایت می‌شود. `/nl` هلندی باز می‌شود.
- [ ] سوئیچ زبان EN/NL در همهٔ صفحات همان صفحه را به زبان دیگر می‌برد (مثلاً `/en/faq` ↔ `/nl/veelgestelde-vragen`).
- [ ] صفحهٔ `/en/sell`: فرم خالی را بفرستید ← خطاها به زبان همان صفحه (انگلیسی یا هلندی) نمایش داده می‌شود.
- [ ] فرم معتبر را بفرستید → پیام موفقیت.
- [ ] `/login` با ایمیل و رمز ادمین → `/dashboard` تعداد و آخرین درخواست‌ها را نشان می‌دهد.
- [ ] `/inquiries` → درخواست باز شود → وضعیت را New → Contacted → Closed تغییر دهید.
- [ ] موبایل (۳۷۵px)، تبلت و دسکتاپ: بدون اسکرول افقی.

## ۹. ایمیل با MailerSend (اختیاری)

۱. در MailerSend یک **Domain** اضافه و رکوردهای DNS (SPF، DKIM) را تأیید کنید.
۲. **API token** بسازید (دسترسی Email).
۳. سه متغیر `MAILERSEND_API_TOKEN`، `MAILERSEND_FROM_EMAIL` (روی دامنهٔ تأییدشده)، `LEAD_NOTIFICATION_EMAIL` را در Vercel بگذارید و Redeploy کنید.

اگر تنظیم نشوند یا خطا بدهند، درخواست‌ها باز هم ذخیره می‌شوند و در صندوق ادمین هستند.

## ۱۰. رفع مشکلات رایج

| علامت                                              | علت / راه‌حل                                                                                    |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Build خطای `P1001` / `Can't reach database` می‌دهد | `DIRECT_URL` یا `DATABASE_URL` اشتباه است؛ `?sslmode=require` را بررسی کنید.                    |
| `Invalid environment variables`                    | یکی از `DATABASE_URL`، `AUTH_SECRET` (حداقل ۳۲ کاراکتر) یا `AUTH_URL` تنظیم نشده.               |
| بعد از لاگین دوباره به `/login` برمی‌گردد          | `AUTH_URL`/`APP_URL` با دامنهٔ واقعی یکی نیست یا `AUTH_TRUST_HOST=true` نیست؛ اصلاح و Redeploy. |
| صفحهٔ `/inquiries` خطا می‌دهد یا جدول وجود ندارد   | Build با `pnpm vercel-build` اجرا نشده؛ Build Command را اصلاح و Redeploy کنید.                 |
| لاگین نمی‌شود                                      | مرحلهٔ ۷ (seed ادمین) روی دیتابیس production انجام نشده یا به دیتابیس اشتباه وصل شده‌اید.       |
| ایمیل نمی‌رود ولی فرم موفق است                     | طبیعی است اگر دامنهٔ MailerSend تأیید نشده؛ لاگ‌های Vercel را ببینید. درخواست ذخیره شده است.    |

## ۱۱. چک‌لیست تحویل به Marstark

ایمیل پاسخ را از `docs/SUBMISSION-EMAIL.md` کپی کنید و پر کنید:

1. لینک HTTPS زنده
2. لینک ریپوی Git (public یا دسترسی داده‌شده)
3. لوگو (SVG: `public/brand/huurbaken-logo.svg`، فاویکون: `src/app/icon.svg`)، کدهای رنگ و نام فونت (Onest)

> ایمیل را **خودتان** ارسال کنید؛ این پروژه هیچ ایمیلی به Marstark نمی‌فرستد.
