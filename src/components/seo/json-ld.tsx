import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

type JsonLdObject = Record<string, unknown>;

/**
 * Renders schema.org structured data. `<` is escaped to prevent breaking out
 * of the script tag (XSS-safe, per the Next.js JSON-LD guide).
 */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return (
    <script
      type="application/ld+json"

      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: siteConfig.name,
  url: siteConfig.url,
  logo: absoluteUrl("/brand/huurbaken-logo.svg"),
  email: "contact@huurbaken.example",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Musterstraße 1",
    postalCode: "10115",
    addressLocality: "Berlin",
    addressCountry: "DE",
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: ["en", "nl"],
  publisher: { "@id": absoluteUrl("/#organization") },
};

export function webPageJsonLd({
  name,
  path,
  description,
}: {
  name: string;
  path: string;
  description?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url: absoluteUrl(path),
    description: description ?? siteConfig.description,
    isPartOf: { "@id": absoluteUrl("/#website") },
  };
}
