"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

/**
 * Mobile/tablet slide-out sidebar drawer using a native modal `<dialog>`.
 * Provides focus trapping, Escape-to-close, scroll locking, and an inert backdrop.
 */
export function AppMobileSidebar({ children }: { children: ReactNode }) {
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 64rem)");

  function show() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function close() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    if (isDesktop && dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [isDesktop]);

  useEffect(() => {
    function handlePopState() {
      if (dialogRef.current?.open) {
        dialogRef.current.close();
      }
    }
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (
      event.target === event.currentTarget ||
      (event.target instanceof Element && event.target.closest("a"))
    ) {
      close();
    }
  }

  return (
    <div className="lg:hidden">
      <Button
        variant="outline"
        size="icon"
        onClick={show}
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
      >
        <Menu aria-hidden="true" className="size-5" />
      </Button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label="Workspace navigation"
        onClick={onDialogClick}
        onClose={() => {
          setOpen(false);
        }}
        className="fixed inset-y-0 right-auto left-0 m-0 h-dvh max-h-dvh w-[min(85vw,18rem)] animate-sidebar-in border-r border-border bg-surface p-0 text-surface-foreground shadow-xl backdrop:bg-overlay backdrop:backdrop-blur-[2px]"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border px-4">
            <Logo href="/dashboard" className="px-2" />
            <Button variant="ghost" size="icon" onClick={close} aria-label="Close navigation menu">
              <X aria-hidden="true" className="size-5" />
            </Button>
          </div>

          <nav aria-label="Mobile main" className="flex-1 overflow-y-auto px-4 py-5">
            {children}
          </nav>

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border px-6 py-4">
            <span className="text-xs font-medium text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </dialog>
    </div>
  );
}
