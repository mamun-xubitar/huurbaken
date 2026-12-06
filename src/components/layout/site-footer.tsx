import { cacheLife } from "next/cache";
import Link from "next/link";
import { Container } from "./container";
import { LogoMark } from "./logo";
import { copy as siteCopy, localePath, type Locale } from "@/modules/marketing/content";

const footerText: Record<
  Locale,
  { note: string; privacy: string; process: string; rights: string }
> = {
  en: {
    note: "A direct conversation about your rented property.",
    privacy: "Privacy",
    process: "How it works",
    rights: "All rights reserved.",
  },
  nl: {
    note: "Een persoonlijk gesprek over je verhuurde woning.",
    privacy: "Privacy",
    process: "Zo werkt het",
    rights: "Alle rechten voorbehouden.",
  },
};

// eslint-disable-next-line @typescript-eslint/require-await -- `use cache` requires an async function
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = footerText[locale];
  const contact = siteCopy[locale].contact;
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-8 py-9 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="grid gap-3">
          <Link
            href={localePath(locale, "home")}
            className="inline-flex w-fit items-center gap-2 font-semibold"
          >
            <LogoMark className="size-7" /> Huurbaken
          </Link>
          <p className="max-w-sm text-sm text-muted-foreground">{copy.note}</p>
          <address className="text-sm text-muted-foreground not-italic">
            {contact.address}
            <br />
            <a className="hover:text-foreground" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </address>
        </div>
        <div className="grid gap-4 sm:justify-items-end">
          <nav aria-label={locale === "nl" ? "Voetnavigatie" : "Footer navigation"}>
            <ul className="flex gap-5 text-sm">
              <li>
                <Link
                  className="text-muted-foreground hover:text-foreground"
                  href={localePath(locale, "process")}
                >
                  {copy.process}
                </Link>
              </li>
              <li>
                <Link
                  className="text-muted-foreground hover:text-foreground"
                  href={localePath(locale, "privacy")}
                >
                  {copy.privacy}
                </Link>
              </li>
              <li>
                <Link
                  className="text-muted-foreground hover:text-foreground"
                  href={localePath(locale, "sell")}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link className="text-muted-foreground hover:text-foreground" href="/login">
                  Admin
                </Link>
              </li>
            </ul>
          </nav>
          <p className="text-xs text-muted-foreground">
            © <CopyrightYear /> Huurbaken. {copy.rights}
          </p>
        </div>
      </Container>
    </footer>
  );
}
