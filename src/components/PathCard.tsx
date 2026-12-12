import Link from "next/link";

import { Eyebrow } from "@/components/ui";
import { localizedHref, type Locale } from "@/lib/i18n";
import { QUOTE_TERMS } from "@/lib/quote";
import type { ServicePath } from "@/lib/site";

const words = {
  en: {
    included: "Included",
    sized: "Every quote sized to the job.",
    terms: QUOTE_TERMS,
  },
  pl: {
    included: "W cenie",
    sized: "Każda wycena dopasowana do zakresu prac.",
    terms: ["Stała cena", "W ciągu jednego dnia roboczego", "Bez zobowiązań"],
  },
} as const;

/**
 * One of the two doors from concept A, wearing concept B's typography.
 * The whole card is the click target; the accent colour identifies the path.
 */
export function PathCard({
  path,
  locale = "en",
}: {
  path: ServicePath;
  locale?: Locale;
}) {
  const isGrow = path.id === "grow";
  const w = words[locale];

  return (
    <Link
      href={localizedHref(path.href, locale)}
      className={`group bg-surface flex h-full flex-col gap-5 p-[clamp(1.5rem,1rem+2vw,2.75rem)] transition-colors duration-200 ${
        isGrow ? "hover:bg-grow-soft" : "hover:bg-platform-soft"
      }`}
    >
      <Eyebrow tone={isGrow ? "grow" : "platform"}>{path.eyebrow}</Eyebrow>

      <h2 className="max-w-[13ch] text-3xl">{path.title}</h2>

      <p className="text-ink-2 max-w-[36ch]">{path.blurb}</p>

      <ul className="mt-1 flex flex-col">
        {path.services.map((service) => (
          <li
            key={service.name}
            className="border-rule flex items-baseline justify-between gap-4 border-b py-2.5 text-sm"
          >
            <span className="text-ink-2">{service.name}</span>
            {service.includedWith && (
              <span className="label text-muted whitespace-nowrap">
                {w.included}
              </span>
            )}
          </li>
        ))}
      </ul>

      {/* Where the prices used to be: the promise that replaces them. */}
      <p className="text-muted text-sm">
        {w.sized}{" "}
        <span className={isGrow ? "text-grow" : "text-platform"}>
          {w.terms.join(" · ")}.
        </span>
      </p>

      <span
        className={`mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold ${
          isGrow ? "text-grow" : "text-platform"
        }`}
      >
        {path.cta}
        <span
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
