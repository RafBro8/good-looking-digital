"use client";

import { usePathname } from "next/navigation";

import {
  englishPathFor,
  LANG_STORAGE_KEY,
  polishPathFor,
  type Locale,
} from "@/lib/i18n";

/**
 * EN | PL, in the header of every page.
 *
 * Each side goes to the same page in the other language when one exists, and
 * to that language's home page when it does not, so the switch never leads to
 * a 404 while the Polish site is still being written.
 *
 * Plain anchors rather than client navigation, on purpose: changing language
 * is rare, and a full load lets the boot script set <html lang> before first
 * paint instead of after hydration.
 *
 * The choice is remembered in sessionStorage, never a cookie (the privacy
 * notice promises none), so a visitor who picked Polish stays on the Polish
 * home page for the rest of the visit. Closing the browser forgets it, and the
 * next visit starts from the browser's own language again.
 *
 * On the 404 page both sides go to the home pages. The pathname is no use
 * there: Vercel serves a prebuilt page whose pathname is "/_not-found", and
 * the address that was asked for does not exist in either language anyway.
 */
export function LanguageSwitch({
  locale,
  notFound = false,
  className,
}: {
  locale: Locale;
  notFound?: boolean;
  className?: string;
}) {
  const pathname = usePathname() ?? "/";
  const english = notFound
    ? "/"
    : locale === "en"
      ? pathname
      : (englishPathFor(pathname) ?? "/");
  const polish = notFound
    ? "/pl"
    : locale === "pl"
      ? pathname
      : (polishPathFor(pathname) ?? "/pl");

  function remember(choice: Locale) {
    try {
      sessionStorage.setItem(LANG_STORAGE_KEY, choice);
    } catch {
      // storage blocked - the link still works, it just is not remembered
    }
  }

  const link = (active: boolean) =>
    `px-2 py-1.5 transition-colors duration-200 ${
      active ? "text-ink" : "text-muted hover:text-ink"
    }`;

  return (
    <nav
      aria-label={locale === "pl" ? "Język" : "Language"}
      className={`label border-rule-strong inline-flex items-center border ${className ?? ""}`}
    >
      <a
        href={english}
        hrefLang="en"
        lang="en"
        title="English"
        aria-current={locale === "en" ? "true" : undefined}
        onClick={() => remember("en")}
        className={link(locale === "en")}
      >
        EN
      </a>
      <span aria-hidden="true" className="bg-rule-strong h-3 w-px" />
      <a
        href={polish}
        hrefLang="pl"
        lang="pl"
        title="Polski"
        aria-current={locale === "pl" ? "true" : undefined}
        onClick={() => remember("pl")}
        className={link(locale === "pl")}
      >
        PL
      </a>
    </nav>
  );
}
