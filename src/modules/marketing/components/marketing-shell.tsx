import type { ReactNode } from "react";
import { LangSync } from "@/components/layout/lang-sync";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { Locale, PublicPage } from "../content";

export function MarketingShell({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page: PublicPage;
  children: ReactNode;
}) {
  return (
    <div lang={locale} className="flex min-h-dvh flex-col">
      <LangSync locale={locale} />
      <SiteHeader locale={locale} page={page} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
