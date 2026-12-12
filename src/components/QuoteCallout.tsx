import Link from "next/link";

import { localizedHref, type Locale } from "@/lib/i18n";
import { quotePl } from "@/lib/pl";
import { QUOTE_PROMISE, QUOTE_TERMS, quoteHref, SMALL_JOBS } from "@/lib/quote";
import { site } from "@/lib/site";

const words = {
  en: {
    body: `${SMALL_JOBS} ${QUOTE_PROMISE}`,
    terms: QUOTE_TERMS,
    cta: "Get your fixed quote →",
    call: "Or call",
  },
  pl: {
    body: `${quotePl.smallJobs} ${quotePl.promise}`,
    terms: quotePl.terms,
    cta: "Zapytaj o stałą wycenę →",
    call: "Albo zadzwoń",
  },
};

/**
 * Where a price list used to be: says small jobs are welcome, promises a fixed
 * quote within a business day, and puts asking one tap away (the form, with
 * the service filled in when there is one, or the phone).
 *
 * Same visual language as the rest of the site: hairline rules, an accent top
 * border for the path, mono labels. No card chrome.
 */
export function QuoteCallout({
  tone = "grow",
  heading,
  body,
  service,
  className = "",
  locale = "en",
}: {
  tone?: "grow" | "platform";
  heading: string;
  /** Defaults to the small-jobs line and the fixed-quote promise. */
  body?: string;
  /** Pre-fills the form with this service. */
  service?: string;
  className?: string;
  locale?: Locale;
}) {
  const w = words[locale];
  const isGrow = tone === "grow";
  return (
    <div
      className={`bg-surface grid gap-6 border-t-2 p-[clamp(1.25rem,1rem+1.5vw,2.25rem)] md:grid-cols-[minmax(0,1fr)_auto] md:items-end ${
        isGrow ? "border-grow" : "border-platform"
      } ${className}`}
    >
      <div>
        <h3 className="max-w-[24ch] text-2xl">{heading}</h3>
        <p className="text-ink-2 mt-3 max-w-[52ch]">{body ?? w.body}</p>
        <p
          className={`label mt-4 flex flex-wrap gap-x-3 gap-y-1 ${isGrow ? "text-grow" : "text-platform"}`}
        >
          {w.terms.map((term, i) => (
            <span key={term}>
              {i > 0 && (
                <span aria-hidden="true" className="text-muted mr-3">
                  ·
                </span>
              )}
              {term}
            </span>
          ))}
        </p>
      </div>
      <div className="flex flex-wrap gap-3 md:flex-col md:items-stretch">
        <Link
          href={localizedHref(quoteHref(service), locale)}
          className={`px-6 py-3.5 text-center text-sm font-bold whitespace-nowrap transition-opacity duration-200 hover:opacity-90 ${
            isGrow ? "bg-grow text-grow-ink" : "bg-platform text-platform-ink"
          }`}
        >
          {w.cta}
        </Link>
        <a
          href={site.phoneHref}
          className="border-rule-strong text-ink hover:border-ink border px-6 py-3.5 text-center text-sm font-semibold whitespace-nowrap transition-colors duration-200"
        >
          {w.call} {site.phone}
        </a>
      </div>
    </div>
  );
}
