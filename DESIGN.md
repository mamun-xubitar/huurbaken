# Huurbaken design system

Huurbaken uses a hand-built, shadcn-style component kit in `src/components/ui`, built with Tailwind CSS v4, `cva`, and `cn`. Use native HTML controls where they fit. Do not add shadcn CLI output, Radix, TanStack, or another headless/table library.

## Brand palette

| Role                  | Hex       | Token                           |
| --------------------- | --------- | ------------------------------- |
| Deep forest / primary | `#173F35` | `bg-primary`, `text-primary`    |
| Evergreen             | `#2A6B5B` | `ring`, links and focus accents |
| Terracotta            | `#C76F4E` | `text-brand-accent`             |
| Warm ivory            | `#F7F6F0` | `bg-background`                 |
| Sand                  | `#E5DCCB` | `bg-brand-sand`                 |
| Ink                   | `#242923` | `text-foreground`               |

The values are defined in `src/app/globals.css`. Use semantic utilities and tokens in components rather than literal color values. Dark mode uses accessible dark surfaces and lightened brand accents.

## Typography and tone

- **Onest** variable font, self-hosted in `src/assets/fonts/onest-latin-variable.woff2`, for headings and body copy.
- Use confident, editorial headings and warm, plain-language body copy. Avoid urgency, guaranteed timelines, unsupported claims, and pressure to accept an offer.
- Use generous spacing, rounded cards, thin borders, calm residential imagery, and restrained terracotta accents.

## Components and accessibility

- Reuse `Button`, `Input`, `Textarea`, `FormField`, `NativeSelect`, `Card`, `Badge`, and existing layout components.
- Every control needs a visible label, visible focus, and a clear error association. Target WCAG 2.1 AA contrast and 40px+ touch targets.
- Use semantic landmarks, keyboard-operable navigation, descriptive link text, and `aria-current` for active routes. Native `<details>` is used for FAQ disclosure.
- At 320px wide, pages must not scroll horizontally. Public navigation, inquiry form, and admin inbox must remain usable on mobile.
- Respect `prefers-reduced-motion`. Do not animate the hero/LCP content in from `opacity: 0`.

## Layout and quality checks

- Public pages use a centered container (`max-w-6xl`) with responsive gutters and a sticky branded header.
- Keep app pages behind their existing page-owned `<Suspense>` boundaries.
- `pnpm design:detect` runs the Impeccable source scan. Check public layouts at phone, tablet, and desktop widths before release.
