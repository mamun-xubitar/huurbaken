import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { LogoMark } from "@/components/layout/logo";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border bg-surface">
        <Container className="flex h-16 items-center">
          <Link href="/en" className="inline-flex items-center gap-2.5 font-semibold">
            <LogoMark />
            Huurbaken
          </Link>
        </Container>
      </header>
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <footer className="border-t border-border py-5">
        <Container>
          <p className="text-xs text-muted-foreground">Huurbaken · Demo administrator sign-in</p>
        </Container>
      </footer>
    </div>
  );
}
