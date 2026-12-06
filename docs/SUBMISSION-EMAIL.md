# Draft reply — 24-Hour Build Challenge (not sent)

**To:** tamzid@marstark.com
**Subject:** Huurbaken — 24-Hour Build Challenge submission

Hi Tamzid,

Thank you for the challenge. Here is my submission for Huurbaken.

1. **Live HTTPS link:** `<https://YOUR-PROJECT.vercel.app>` (English `/en`, Dutch `/nl`)
2. **Git repository:** `<https://github.com/YOUR-USER/huurbaken>`
3. **Brand assets**
   - Logo (SVG): `public/brand/huurbaken-logo.svg`
   - Favicon (SVG): `src/app/icon.svg` (served at `/icon.svg`; PNG `/apple-icon` for iOS)
   - Colors: deep forest `#173F35` (primary), evergreen `#2A6B5B` (secondary/focus), terracotta `#C76F4E` (accent), warm ivory `#F7F6F0` (background), sand `#E5DCCB` (support), ink `#242923` (text)
   - Font: **Onest** (variable, self-hosted) for headings and body

**What is included**

- Bilingual EN/NL site with a language switch that keeps the equivalent page: Home, How it works, About, FAQ, Sell your property (lead form), Privacy.
- Lead form: property type, location/postal code, monthly rent (optional), name, email, phone (optional), notes (optional), privacy consent. Localized validation and success state; server-side validation, honeypot and rate limiting.
- Inquiries are stored in PostgreSQL and reviewed in an admin inbox (`/login`) with New / Contacted / Closed statuses and a dashboard summary.
- Optional MailerSend receipt + internal notification (inquiries are saved even if email is not configured).
- Responsive (phone, tablet, desktop), keyboard accessible, original copy and SVG artwork. All data is test data.

Test admin access can be provided on request.

Best regards,
`<Your name>`
