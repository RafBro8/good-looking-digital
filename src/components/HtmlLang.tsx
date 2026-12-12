"use client";

import { useEffect } from "react";

/**
 * Keeps <html lang> right after client-side navigation.
 *
 * The boot script sets it before first paint on a full load. A link from a
 * Polish page to an English one navigates without a reload, so this puts it
 * back to English when the Polish layout leaves the screen. The content
 * itself is wrapped in lang="pl" either way, which is what a screen reader
 * goes by.
 */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    return () => root.setAttribute("lang", "en");
  }, [lang]);
  return null;
}
