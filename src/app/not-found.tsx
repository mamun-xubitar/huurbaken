import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/layout/logo";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found · Pagina niet gevonden",
  robots: { index: false },
};

/** Bilingual: unknown URLs have no locale to infer, so both languages are shown. */
export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-4 py-16 text-center">
      <div className="grid max-w-md justify-items-center gap-5">
        <LogoMark className="size-10" />
        <p className="font-mono text-sm font-semibold text-primary">404</p>
        <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
        <p lang="en" className="text-muted-foreground">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <p lang="nl" className="text-muted-foreground">
          Deze pagina bestaat niet of is verplaatst.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/en" lang="en" className={buttonVariants({ variant: "outline" })}>
            Back to English site
          </Link>
          <Link href="/nl" lang="nl" className={buttonVariants({ variant: "outline" })}>
            Naar de Nederlandse site
          </Link>
        </div>
      </div>
    </main>
  );
}
