"use client";

import type { Route } from "next";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import type { Locale, PublicPage } from "@/modules/marketing/content";

type NavItem = { page: PublicPage; label: string; href: Route };

const text: Record<Locale, { open: string; close: string; menu: string }> = {
  en: { open: "Open menu", close: "Close menu", menu: "Menu" },
  nl: { open: "Menu openen", close: "Menu sluiten", menu: "Menu" },
};

/**
 * Mobile/tablet navigation drawer. Uses a native modal `<dialog>`, which gives
 * a focus trap, Escape-to-close and an inert page behind it for free.
 */
export function MobileNav({
  locale,
  page,
  items,
  action,
}: {
  locale: Locale;
  page: PublicPage;
  items: NavItem[];
  action: { label: string; href: Route };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const labels = text[locale];

  function show() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function close() {
    dialogRef.current?.close();
  }

  // Clicking the dimmed backdrop (the dialog element itself) closes the drawer.
  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) close();
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={show}
        aria-label={labels.open}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-secondary"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>
      <dialog
        ref={dialogRef}
        id="mobile-nav"
        aria-label={labels.menu}
        onClick={onDialogClick}
        onClose={() => {
          setOpen(false);
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-[min(88vw,22rem)] animate-drawer-in border-l border-border bg-background p-0 text-foreground shadow-xl backdrop:bg-foreground/40"
      >
        <div className="flex h-full flex-col gap-6 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold tracking-tight">{labels.menu}</span>
            <button
              type="button"
              onClick={close}
              aria-label={labels.close}
              className="inline-flex size-11 items-center justify-center rounded-full hover:bg-secondary"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <nav aria-label={locale === "nl" ? "Hoofdnavigatie mobiel" : "Mobile navigation"}>
            <ul className="grid gap-1">
              {items.map((item) => (
                <li key={item.page}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={page === item.page ? "page" : undefined}
                    className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-muted-foreground hover:bg-secondary hover:text-foreground aria-[current=page]:bg-secondary aria-[current=page]:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href={action.href}
            onClick={close}
            className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            {action.label}
          </Link>
        </div>
      </dialog>
    </div>
  );
}
