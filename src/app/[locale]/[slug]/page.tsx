import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/modules/marketing/components/content-page";
import { MarketingShell } from "@/modules/marketing/components/marketing-shell";
import { copy, hasLocale, localePath, locales, pageFromSlug } from "@/modules/marketing/content";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.entries(copy[locale].pages).map(([page]) => ({
      locale,
      slug:
        localePath(locale, page as "process" | "about" | "faq" | "sell" | "privacy")
          .split("/")
          .at(-1) ?? "",
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const page = pageFromSlug(locale, slug);
  if (!page || page === "home") notFound();
  const content = copy[locale].pages[page];
  return {
    ...buildMetadata({
      title: content.title,
      description: content.description,
      path: localePath(locale, page),
      ogLocale: locale === "nl" ? "nl_NL" : "en_GB",
    }),
    alternates: {
      canonical: localePath(locale, page),
      languages: {
        en: localePath("en", page),
        nl: localePath("nl", page),
        "x-default": localePath("en", page),
      },
    },
  };
}

async function LocalizedContent({ params }: Pick<PageProps<"/[locale]/[slug]">, "params">) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const page = pageFromSlug(locale, slug);
  if (!page || page === "home") notFound();
  return (
    <MarketingShell locale={locale} page={page}>
      <ContentPage locale={locale} page={page} />
    </MarketingShell>
  );
}

export default function LocalizedContentPage({ params }: PageProps<"/[locale]/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-12 sm:px-6">
          <PageSkeleton />
        </div>
      }
    >
      <LocalizedContent params={params} />
    </Suspense>
  );
}
