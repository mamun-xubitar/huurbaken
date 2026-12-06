import { notFound } from "next/navigation";
import { LangSync } from "@/components/layout/lang-sync";
import { hasLocale, locales } from "@/modules/marketing/content";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    <div lang={locale}>
      <LangSync locale={locale} />
      {children}
    </div>
  );
}
