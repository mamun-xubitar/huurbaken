import Link from "next/link";
import { Container } from "./container";
import { LogoMark } from "./logo";
import { MobileNav } from "./mobile-nav";
import { localePath, type Locale, type PublicPage } from "@/modules/marketing/content";

const navigation: Record<Locale, { page: PublicPage; label: string }[]> = {
  en: [
    { page: "process", label: "How it works" },
    { page: "about", label: "About" },
    { page: "faq", label: "FAQ" },
  ],
  nl: [
    { page: "process", label: "Zo werkt het" },
    { page: "about", label: "Over ons" },
    { page: "faq", label: "Veelgestelde vragen" },
  ],
};

const actionLabel: Record<Locale, string> = {
  en: "Tell us about your property",
  nl: "Vertel over je woning",
};

export function SiteHeader({ locale, page }: { locale: Locale; page: PublicPage }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <Container className="flex min-h-18 items-center justify-between gap-4 py-3">
        <Link
          href={localePath(locale, "home")}
          className="inline-flex items-center gap-2.5 rounded-md"
        >
          <LogoMark className="size-9" />
          <span className="font-semibold tracking-tight">Huurbaken</span>
        </Link>
        <nav
          aria-label={locale === "nl" ? "Hoofdnavigatie" : "Main navigation"}
          className="hidden lg:block"
        >
          <ul className="flex items-center gap-1">
            {navigation[locale].map((item) => (
              <li key={item.page}>
                <Link
                  href={localePath(locale, item.page)}
                  aria-current={page === item.page ? "page" : undefined}
                  className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground aria-[current=page]:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label={locale === "nl" ? "Taal" : "Language"}
            className="flex rounded-full border border-border bg-surface p-1 text-xs font-semibold"
          >
            <Link
              href={localePath("en", page)}
              aria-current={locale === "en" ? "page" : undefined}
              className="rounded-full px-2.5 py-1.5 text-muted-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
            >
              EN
            </Link>
            <Link
              href={localePath("nl", page)}
              aria-current={locale === "nl" ? "page" : undefined}
              className="rounded-full px-2.5 py-1.5 text-muted-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
            >
              NL
            </Link>
          </nav>
          <Link
            href={localePath(locale, "sell")}
            className="hidden rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover lg:inline-flex"
          >
            {actionLabel[locale]}
          </Link>
          <MobileNav
            locale={locale}
            page={page}
            items={navigation[locale].map((item) => ({
              page: item.page,
              label: item.label,
              href: localePath(locale, item.page),
            }))}
            action={{ label: actionLabel[locale], href: localePath(locale, "sell") }}
          />
        </div>
      </Container>
    </header>
  );
}
