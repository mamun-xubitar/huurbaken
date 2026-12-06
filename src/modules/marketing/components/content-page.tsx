import Link from "next/link";
import { ArrowRight, MapPin, Mail } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { InquiryForm } from "./inquiry-form";
import { localePath, type Locale, type PublicPage, copy } from "../content";

type ArticlePage = Exclude<PublicPage, "home">;

export function ContentPage({ locale, page }: { locale: Locale; page: ArticlePage }) {
  const text = copy[locale];
  const content = text.pages[page];
  return (
    <>
      <section className="bg-primary py-16 text-primary-foreground sm:py-24">
        <Container className="grid gap-5">
          <p className="text-xs font-bold tracking-[.15em] text-brand-sand uppercase">
            Huurbaken · {text.nav[page]}
          </p>
          <h1 className="max-w-4xl text-4xl leading-[1.08] font-medium tracking-[-.045em] sm:text-6xl">
            {content.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-primary-foreground/75 sm:text-lg sm:leading-8">
            {content.intro}
          </p>
          {page === "process" || page === "about" ? (
            <Link
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold text-primary"
              href={localePath(locale, "sell")}
            >
              {text.nav.sell}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          ) : null}
        </Container>
      </section>

      {page === "sell" ? <InquirySection locale={locale} /> : null}
      {page === "faq" ? <FaqSection locale={locale} /> : null}
      {page === "privacy" ? <ArticleSections locale={locale} page={page} /> : null}
      {page === "process" || page === "about" ? (
        <ArticleSections locale={locale} page={page} />
      ) : null}
    </>
  );
}

function ArticleSections({
  locale,
  page,
}: {
  locale: Locale;
  page: "process" | "about" | "privacy";
}) {
  const content = copy[locale].pages[page];
  return (
    <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[.55fr_1.45fr]">
      <p className="text-xs font-bold tracking-[.15em] text-brand-accent uppercase">
        {locale === "nl" ? "Onze aanpak" : "Our approach"}
      </p>
      <div className="divide-y divide-border border-y border-border">
        {content.sections.map((section) => (
          <article
            key={section.title}
            className="grid gap-3 py-7 sm:grid-cols-[12rem_1fr] sm:gap-10 sm:py-9"
          >
            <h2 className="font-semibold tracking-tight">{section.title}</h2>
            <p className="max-w-2xl leading-7 text-muted-foreground">{section.body}</p>
          </article>
        ))}
      </div>
    </Container>
  );
}

function FaqSection({ locale }: { locale: Locale }) {
  const content = copy[locale];
  return (
    <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[.65fr_1.35fr]">
      <div className="grid content-start gap-4">
        <h2 className="text-2xl font-medium tracking-tight">
          {locale === "nl" ? "Nog iets weten?" : "Need to know more?"}
        </h2>
        <p className="leading-7 text-muted-foreground">
          {locale === "nl"
            ? "Stel ons gerust je vraag. Een eerste gesprek is vrijblijvend."
            : "You are welcome to ask us. A first conversation has no obligation."}
        </p>
        <Link
          href={localePath(locale, "sell")}
          className={buttonVariants({ className: "mt-2 w-fit rounded-full" })}
        >
          {content.nav.sell}
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className="divide-y divide-border border-y border-border">
        {content.questions.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="text-xl text-primary transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-2xl pt-4 leading-7 text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </Container>
  );
}

function InquirySection({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
      <aside className="grid content-start gap-5">
        <div className="grid gap-2">
          <h2 className="text-2xl font-semibold tracking-tight">{text.form.title}</h2>
          <p className="leading-7 text-muted-foreground">{text.form.intro}</p>
        </div>
        <div className="rounded-2xl border border-border bg-secondary/60 p-5">
          <p className="text-xs font-bold tracking-[.14em] text-primary uppercase">
            {text.contact.office}
          </p>
          <p className="mt-3 flex items-start gap-2 text-sm leading-6">
            <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            {text.contact.address}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm">
            <Mail aria-hidden="true" className="size-4 text-primary" />
            {text.contact.email}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">{text.contact.note}</p>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">{text.form.noPressure}</p>
      </aside>
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        <InquiryForm locale={locale} />
      </div>
    </Container>
  );
}
