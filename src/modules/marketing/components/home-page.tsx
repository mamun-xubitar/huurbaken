import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Check, MoveUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { localePath, type Locale, copy, type SiteCopy } from "../content";

type HomeContent = SiteCopy["home"];

export function HomePage({ locale }: { locale: Locale }) {
  const text = copy[locale].home;
  return (
    <>
      <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
      <HeroSection locale={locale} text={text} />
      <ProcessSection locale={locale} text={text} />
      <PropertySection text={text} />
      <ClosingSection locale={locale} text={text} />
    </>
  );
}

function HeroSection({ locale, text }: { locale: Locale; text: HomeContent }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-background">
      <Container className="grid min-h-[660px] gap-10 py-12 sm:py-16 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:gap-12 lg:py-20">
        <div className="relative z-10 grid content-center gap-7">
          <p className="flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold tracking-[.12em] text-primary uppercase">
            <span className="size-2 rounded-full bg-brand-accent" />
            {text.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="max-w-[13ch] text-5xl leading-[1.02] font-medium tracking-[-.055em] sm:text-6xl lg:text-[4.7rem]"
          >
            {text.title}
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {text.intro}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={localePath(locale, "sell")}
              className={buttonVariants({ size: "lg", className: "rounded-full" })}
            >
              {text.primary}
              <MoveUpRight aria-hidden="true" />
            </Link>
            <Link
              href={localePath(locale, "process")}
              className={buttonVariants({
                size: "lg",
                variant: "outline",
                className: "rounded-full",
              })}
            >
              {text.secondary}
              <ArrowDownRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-2 pt-2 text-sm text-muted-foreground sm:grid-cols-3 sm:gap-4">
            {text.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-secondary text-primary">
                  <Check aria-hidden="true" className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative min-h-[350px] overflow-hidden rounded-[1.75rem] bg-brand-sand sm:min-h-[480px] lg:min-h-[560px]">
          <Image
            src="/images/huurbaken-house.svg"
            alt="Illustration of a welcoming residential building"
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4 rounded-2xl border border-border bg-surface/90 p-4 shadow-lg backdrop-blur sm:right-6 sm:bottom-6 sm:left-6 sm:p-5">
            <span className="max-w-[20rem] text-sm leading-6 font-medium text-foreground sm:text-base">
              {text.aside}
            </span>
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
            >
              <ArrowRight className="size-4" />
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

function ProcessSection({ locale, text }: { locale: Locale; text: HomeContent }) {
  return (
    <section
      aria-labelledby="process-title"
      className="border-y border-border bg-surface py-20 sm:py-24"
    >
      <Container>
        <div className="mb-12 grid gap-3 sm:max-w-2xl">
          <p className="text-xs font-bold tracking-[.15em] text-brand-accent uppercase">
            {text.sectionEyebrow}
          </p>
          <h2
            id="process-title"
            className="text-3xl leading-tight font-medium tracking-tight sm:text-5xl"
          >
            {text.sectionTitle}
          </h2>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {text.steps.map((step) => (
            <li
              key={step.number}
              className="group grid min-h-64 content-between rounded-2xl border border-border bg-background p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
            >
              <span className="text-sm font-semibold text-primary/60">{step.number}</span>
              <div className="grid gap-3">
                <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          href={localePath(locale, "process")}
          className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          {text.secondary}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </Container>
    </section>
  );
}

function PropertySection({ text }: { text: HomeContent }) {
  return (
    <section aria-labelledby="property-title" className="py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div className="grid gap-4">
          <p className="text-xs font-bold tracking-[.15em] text-brand-accent uppercase">
            {text.propertyEyebrow}
          </p>
          <h2
            id="property-title"
            className="text-3xl leading-tight font-medium tracking-tight sm:text-5xl"
          >
            {text.propertyTitle}
          </h2>
          <p className="max-w-lg leading-7 text-muted-foreground">{text.propertyIntro}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {text.properties.map((property, index) => (
            <li
              key={property}
              className="flex min-h-24 items-center justify-between gap-4 rounded-xl border border-border bg-surface px-5 py-4"
            >
              <span className="font-medium">{property}</span>
              <span className="text-sm text-muted-foreground">0{index + 1}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function ClosingSection({ locale, text }: { locale: Locale; text: HomeContent }) {
  return (
    <section className="bg-primary py-16 text-primary-foreground sm:py-20">
      <Container className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid max-w-2xl gap-3">
          <h2 className="text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
            {text.ctaTitle}
          </h2>
          <p className="max-w-xl leading-7 text-primary-foreground/75">{text.ctaBody}</p>
        </div>
        <Link
          href={localePath(locale, "sell")}
          className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-background px-5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
        >
          {text.primary}
          <MoveUpRight aria-hidden="true" className="size-4" />
        </Link>
      </Container>
    </section>
  );
}
