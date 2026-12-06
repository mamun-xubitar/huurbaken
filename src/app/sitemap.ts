import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { localePath, locales } from "@/modules/marketing/content";

/** Public, indexable pages only. Authenticated areas are excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["home", "process", "about", "faq", "sell", "privacy"] as const;
  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: absoluteUrl(localePath(locale, page)),
      alternates: {
        languages: {
          en: absoluteUrl(localePath("en", page)),
          nl: absoluteUrl(localePath("nl", page)),
        },
      },
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.7,
    })),
  );
}
