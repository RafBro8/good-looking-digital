"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import type { Locale } from "@/lib/i18n";

type Item = { href: string; label: string };

const moreLabel = { en: "More", pl: "Więcej" } as const;

declare global {
  interface Window {
    __gldPhoneNav?: () => void;
  }
}

/**
 * The menu row on phones and tablets: as many links as fit, the rest under
 * "More".
 *
 * Five links do not fit beside the language switch and the theme button on
 * most phones (Polish needs a 430px screen), and a row that scrolls sideways
 * looks finished at whichever word it is cut on. So the row measures itself
 * (see phoneNavScript in phone-nav-script.ts) and puts what does not fit into
 * a short list. Where all five fit, as on a large phone, a phone turned
 * sideways or a tablet, there is no More at all.
 *
 * React only opens and closes the list. Which links show where is decided by
 * one attribute the script sets on <html> and a few CSS rules in globals.css,
 * so the menu is right from the first frame instead of after hydration. With
 * scripts off, every link stays in the row and it scrolls, as it did before.
 */
export function PhoneNav({ items, locale }: { items: Item[]; locale: Locale }) {
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const listId = useId();

  // A header drawn by a client-side page change is a new element; measure it.
  useEffect(() => {
    window.__gldPhoneNav?.();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent) {
        if (event.key === "Escape") setOpen(false);
        return;
      }
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const link =
    "text-ink-2 hover:text-ink shrink-0 py-3 text-sm whitespace-nowrap transition-colors duration-200";

  return (
    <nav
      ref={navRef}
      id="phone-nav"
      className="relative flex min-w-0 flex-1 items-center gap-3"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`phone-nav-item ${link}`}
        >
          {item.label}
        </Link>
      ))}

      <div className="phone-nav-more relative shrink-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
          className={`${link} inline-flex items-center gap-1`}
        >
          {moreLabel[locale]}
          <span
            aria-hidden="true"
            className={`text-[0.65rem] transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          >
            ▾
          </span>
        </button>
        {open && (
          <ul
            id={listId}
            className="border-rule-strong bg-paper absolute top-full right-0 z-50 min-w-40 border py-1 shadow-lg"
          >
            {/* Every link is here; CSS hides the ones already in the row. */}
            {items.map((item) => (
              <li key={item.href} className="phone-nav-extra">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-ink-2 hover:text-ink hover:bg-surface block px-4 py-3 text-sm whitespace-nowrap transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* The full row at its natural width, invisible, for measuring only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 h-0 w-0 overflow-hidden"
      >
        <div data-measure className="flex w-max">
          {items.map((item) => (
            <span
              key={item.href}
              className="shrink-0 text-sm whitespace-nowrap"
            >
              {item.label}
            </span>
          ))}
          <span className="inline-flex shrink-0 items-center gap-1 text-sm whitespace-nowrap">
            {moreLabel[locale]}
            <span className="text-[0.65rem]">▾</span>
          </span>
        </div>
      </div>
    </nav>
  );
}
