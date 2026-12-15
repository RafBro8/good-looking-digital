import Link from "next/link";

import { Container } from "@/components/ui";
import { SocialLinks } from "@/components/SocialLinks";
import { localizedHref, type Locale } from "@/lib/i18n";
import { servicePl, sitePl } from "@/lib/pl";
import { serviceHrefForRow } from "@/lib/services";
import { townHref } from "@/lib/towns";
import { paths, serviceArea, site } from "@/lib/site";

const words = {
  en: {
    grow: "Grow",
    platform: "Platform",
    serving: "Serving",
    pricing: "Pricing",
    about: "About",
    sign: "Sign a document",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    builtHere: "Built and tested in-house",
  },
  pl: {
    grow: "Rozwój firmy",
    platform: "Platformy",
    serving: "Obsługujemy",
    pricing: "Wycena",
    about: "O nas",
    sign: "Podpisz dokument",
    privacy: "Polityka prywatności",
    terms: "Regulamin",
    builtHere: "Zbudowane i przetestowane u nas",
  },
} as const;

/**
 * Both service columns come from paths[] rather than from a hand-written list
 * here. The old list was four labels pointing at /grow and four at /platform,
 * with no fragment on any of them - so the first click navigated and every
 * click after it was a no-op, because the router was already on that URL.
 * Generating the links from the same data as the rows they point at means a
 * renamed service moves its own link with it.
 *
 * Fragments then replaced that, and every link still felt like the same
 * destination - because it was: a row in a price table is not somewhere to
 * arrive. serviceHrefForRow now sends each label to its own service page, and
 * falls back to the row only for the two services that deliberately have no
 * page of their own.
 */
function ServiceColumn({
  pathId,
  locale,
}: {
  pathId: "grow" | "platform";
  locale: Locale;
}) {
  const path = paths.find((p) => p.id === pathId)!;
  const hover = pathId === "grow" ? "hover:text-grow" : "hover:text-platform";

  return (
    <div>
      <p className="label text-muted">{words[locale][pathId]}</p>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {path.services
          .filter((service) => service.footerLabel)
          .map((service) => (
            <li key={service.name}>
              <Link
                href={localizedHref(
                  serviceHrefForRow(pathId, service.name),
                  locale,
                )}
                className={`text-ink-2 ${hover} transition-colors duration-200`}
              >
                {locale === "pl"
                  ? servicePl(service.name).footerLabel
                  : service.footerLabel}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const w = words[locale];
  const href = (path: string) => localizedHref(path, locale);
  return (
    <footer className="border-rule border-t">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-ink text-lg font-semibold tracking-tight">
              Good Looking <span className="text-grow">Digital</span>
            </p>
            <p className="text-muted mt-2 max-w-[28ch] text-sm">
              {locale === "pl" ? sitePl.tagline : site.tagline}
            </p>
            {/* Under the wordmark rather than in the bottom bar: this column
                is the one that says who we are, and a profile link is the
                same kind of claim as the name and the tagline above it. */}
            <SocialLinks className="mt-3" locale={locale} />
          </div>

          <ServiceColumn pathId="grow" locale={locale} />

          <ServiceColumn pathId="platform" locale={locale} />

          <div>
            <p className="label text-muted">{w.serving}</p>
            {/* Towns with a page of their own link to it. Lockport is
                served and named here like the rest, and has no page, so it
                stays plain text rather than pointing at a 404. */}
            <p className="text-ink-2 mt-3 text-sm leading-relaxed">
              {serviceArea.map((town, i) => {
                const href = townHref(town);
                return (
                  <span key={town}>
                    {i > 0 && " · "}
                    {href ? (
                      <Link
                        href={localizedHref(href, locale)}
                        className="hover:text-grow transition-colors duration-200"
                      >
                        {town}
                      </Link>
                    ) : (
                      town
                    )}
                  </span>
                );
              })}{" "}
              - {locale === "pl" ? sitePl.reach : site.reach}.
            </p>
            <a
              href={site.phoneHref}
              className="text-ink hover:text-grow mt-4 block text-lg font-semibold transition-colors duration-200"
            >
              {site.phone}
            </a>
            {/* A real space, because these two are adjacent elements and JSX
                emits no whitespace between them. On screen it makes no
                difference, since the phone is a block and the email has a top
                margin. To anything reading the text out of the markup they
                were one run of characters, which is how Google printed the
                phone number and the email address as a single word in the
                snippet for every page on the site. */}{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-ink-2 hover:text-grow mt-1.5 inline-block text-sm font-semibold [overflow-wrap:anywhere] transition-colors duration-200"
            >
              {site.email}
            </a>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              <Link
                href={href("/pricing")}
                className="text-ink-2 hover:text-ink text-sm transition-colors duration-200"
              >
                {w.pricing}
              </Link>
              <Link
                href={href("/about")}
                className="text-ink-2 hover:text-ink text-sm transition-colors duration-200"
              >
                {w.about}
              </Link>
              <Link
                href={href("/sign")}
                className="text-ink-2 hover:text-ink text-sm transition-colors duration-200"
              >
                {w.sign}
              </Link>
              <Link
                href={href("/privacy")}
                className="text-ink-2 hover:text-ink text-sm transition-colors duration-200"
              >
                {w.privacy}
              </Link>
              {/* Linked from the footer because the A2P campaign names this
                  page as the programme's terms, and a carrier reviewing it
                  should be able to find it from any page rather than only
                  from a url pasted into a form. */}
              <Link
                href={href("/terms")}
                className="text-ink-2 hover:text-ink text-sm transition-colors duration-200"
              >
                {w.terms}
              </Link>
            </div>
          </div>
        </div>

        <div className="border-rule flex flex-wrap justify-between gap-3 border-t py-6">
          <p className="label text-muted">
            © {new Date().getFullYear()} {site.legalName} - {site.base}
          </p>
          <p className="label text-muted">{w.builtHere}</p>
        </div>
      </Container>
    </footer>
  );
}
