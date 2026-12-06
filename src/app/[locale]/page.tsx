import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import { buildMetadata } from "@/lib/seo";
import { HomePage } from "@/modules/marketing/components/home-page";
import { MarketingShell } from "@/modules/marketing/components/marketing-shell";
import { copy, hasLocale, localePath } from "@/modules/marketing/content";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const title = copy[locale].home.title;
  return {
    ...buildMetadata({
      title,
      path: localePath(locale, "home"),
      ogLocale: locale === "nl" ? "nl_NL" : "en_GB",
    }),
    alternates: {
      canonical: localePath(locale, "home"),
      languages: { en: "/en", nl: "/nl", "x-default": "/en" },
    },
  };
}

async function LocaleHome({ params }: Pick<PageProps<"/[locale]">, "params">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    <MarketingShell locale={locale} page="home">
      <HomePage locale={locale} />
    </MarketingShell>
  );
}

export default function LocaleHomePage({ params }: PageProps<"/[locale]">) {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-12 sm:px-6">
          <PageSkeleton />
        </div>
      }
    >
      <LocaleHome params={params} />
    </Suspense>
  );
}
