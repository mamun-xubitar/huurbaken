"use client";

import { useEffect } from "react";

/** Keeps `<html lang>` in step with the active locale (the root layout is shared by all routes). */
export function LangSync({ locale }: { locale: string }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
