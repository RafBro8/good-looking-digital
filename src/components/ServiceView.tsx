import Link from "next/link";

import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { localizedHref, polishPathFor, type Locale } from "@/lib/i18n";
import { INCLUDED_LABEL, quoteHref } from "@/lib/quote";
import {
  serviceIsIncluded,
  serviceQuoteName,
  serviceRowHref,
  type ServiceDetail,
} from "@/lib/services";
import { openingHours, site } from "@/lib/site";

/** The words the layout itself carries, in both languages. */
const words = {
  en: {
    websiteQuote: "Get your website quote →",
    fixedQuote: "Get your fixed quote →",
    beside: "See this beside everything else →",
    included: `${INCLUDED_LABEL} build`,
    uses: "When it is worth doing",
    get: "What you get",
    how: "How it works",
    limits: "What this does not cover",
    questions: "Questions",
    start: "Start a project →",
  },
  pl: {
    websiteQuote: "Zapytaj o wycenę strony →",
    fixedQuote: "Zapytaj o stałą wycenę →",
    beside: "Zobacz na tle pozostałych usług →",
    included: "W cenie budowy strony",
    uses: "Kiedy warto",
    get: "Co dostajesz",
    how: "Jak to wygląda",
    limits: "Czego to nie obejmuje",
    questions: "Pytania",
    start: "Zacznij projekt →",
  },
} as const;

/**
 * A service page, in either language. The English page passes the service
 * as it is; the Polish one passes it with its words swapped in (see
 * pl-services.ts). Slugs stay English inside, so every link is built from
 * the English address and pointed at its Polish twin by localizedHref, and
 * the quote link keeps naming the service the way the form expects.
 */
export function ServiceView({
  service,
  locale,
}: {
  service: ServiceDetail;
  locale: Locale;
}) {
  const w = words[locale];
  const href = (path: string) => localizedHref(path, locale);
  const englishPath = `/services/${service.slug}`;
  const pagePath =
    locale === "pl" ? (polishPathFor(englishPath) ?? englishPath) : englishPath;

  const quoteFor = serviceQuoteName(service);
  const isGrow = service.path === "grow";

  /**
   * Describes the service to a search engine.
   *
   * Deliberately modest: a provider, an area and a name. No aggregateRating
   * and no review count, because there are no reviews yet and inventing them
   * is both a lie and a manual action waiting to happen.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    inLanguage: locale,
    serviceType: service.sourceNames.join(" and "),
    provider: {
      "@type": "ProfessionalService",
      name: site.legalName,
      url: site.url,
      telephone: site.phone,
      email: site.email,
      openingHoursSpecification: openingHours,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mokena",
        addressRegion: "IL",
        addressCountry: "US",
      },
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: site.region,
    },
    url: `${site.url}${pagePath}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // The value is built above from our own constants, never from user
        // input, so there is nothing here that could carry a script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader locale={locale} />

      <main>
        {/* ---------- hero ---------- */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(2rem,1rem+3vw,3.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone={service.path}>{service.eyebrow}</Eyebrow>
              <h1 className="mt-3 max-w-[18ch] text-4xl">{service.title}</h1>
              <p className="text-ink-2 measure mt-6 text-lg">{service.lede}</p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={href(quoteHref(quoteFor))}
                  className={`px-6 py-3.5 text-sm font-bold transition-opacity duration-200 hover:opacity-90 ${
                    isGrow
                      ? "bg-grow text-grow-ink"
                      : "bg-platform text-platform-ink"
                  }`}
                >
                  {serviceIsIncluded(service) ? w.websiteQuote : w.fixedQuote}
                </Link>
                <Link
                  href={href(serviceRowHref(service))}
                  className={`text-sm font-semibold hover:opacity-75 ${
                    isGrow ? "text-grow" : "text-platform"
                  }`}
                >
                  {w.beside}
                </Link>
              </div>
              {serviceIsIncluded(service) && (
                <p
                  className={`label mt-4 ${isGrow ? "text-grow" : "text-platform"}`}
                >
                  {w.included}
                </p>
              )}
            </Reveal>
          </Container>
        </section>

        {/* ---------- when it is worth doing ---------- */}
        {service.uses && (
          <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
            <Container>
              <Reveal>
                <Eyebrow tone={service.path}>{w.uses}</Eyebrow>
                <ul className="border-rule-strong mt-6 grid gap-x-10 border-t-2 pt-2 md:grid-cols-2">
                  {service.uses.map((use) => (
                    <li
                      key={use}
                      className="border-rule text-ink-2 border-b py-3 text-sm leading-relaxed"
                    >
                      {use}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Container>
          </section>
        )}

        {/* ---------- what you get ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone={service.path}>{w.get}</Eyebrow>
            </Reveal>

            <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {service.included.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <div className="border-rule border-t pt-4">
                    <h2 className="text-lg font-semibold tracking-tight">
                      {item.title}
                    </h2>
                    <p className="text-ink-2 mt-2 text-sm leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ---------- how it works ---------- */}
        {service.process && (
          <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
            <Container>
              <Reveal>
                <Eyebrow tone={service.path}>{w.how}</Eyebrow>
              </Reveal>

              <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {service.process.map((step, i) => (
                  <Reveal key={step.title} delay={i * 70}>
                    <li className="border-rule border-t pt-4">
                      <p className="label text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-2 text-lg font-semibold tracking-tight">
                        {step.title}
                      </h2>
                      <p className="text-ink-2 mt-2 text-sm leading-relaxed">
                        {step.body}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </Container>
          </section>
        )}

        {/* ---------- the free tool ---------- */}
        {service.selfServe && (
          <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
            <Container>
              <Reveal>
                <div className="border-rule-strong max-w-[60ch] border-l-2 pl-6">
                  <h2 className="text-2xl tracking-tight">
                    {service.selfServe.title}
                  </h2>
                  <p className="text-ink-2 mt-3 text-sm leading-relaxed">
                    {service.selfServe.body}
                  </p>
                  <a
                    href={service.selfServe.href}
                    className={`mt-4 inline-block text-sm font-semibold hover:opacity-75 ${
                      isGrow ? "text-grow" : "text-platform"
                    }`}
                  >
                    {service.selfServe.linkText}
                  </a>
                </div>
              </Reveal>
            </Container>
          </section>
        )}

        {/* ---------- the service people often need alongside ---------- */}
        {service.related && (
          <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
            <Container>
              <Reveal>
                <div className="border-rule-strong max-w-[60ch] border-l-2 pl-6">
                  <h2 className="text-2xl tracking-tight">
                    {service.related.title}
                  </h2>
                  <p className="text-ink-2 mt-3 text-sm leading-relaxed">
                    {service.related.body}
                  </p>
                  <Link
                    href={href(`/services/${service.related.slug}`)}
                    className={`mt-4 inline-block text-sm font-semibold hover:opacity-75 ${
                      isGrow ? "text-grow" : "text-platform"
                    }`}
                  >
                    {service.related.linkText}
                  </Link>
                </div>
              </Reveal>
            </Container>
          </section>
        )}

        {/* ---------- limits ---------- */}
        {service.notIncluded && (
          <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
            <Container>
              <Reveal>
                <Eyebrow tone={service.path}>{w.limits}</Eyebrow>
                <ul className="border-rule-strong mt-6 max-w-[60ch] border-t-2 pt-4">
                  {service.notIncluded.map((limit) => (
                    <li
                      key={limit}
                      className="border-rule text-ink-2 border-b py-3 text-sm leading-relaxed"
                    >
                      {limit}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Container>
          </section>
        )}

        {/* ---------- faqs ---------- */}
        {service.faqs && (
          <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
            <Container>
              <Reveal>
                <Eyebrow tone={service.path}>{w.questions}</Eyebrow>
              </Reveal>

              <dl className="mt-8">
                {service.faqs.map((faq, i) => (
                  <Reveal key={faq.q} delay={i * 50}>
                    <div className="border-rule grid gap-2 border-b py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-8">
                      <dt className="text-lg font-semibold tracking-tight">
                        {faq.q}
                      </dt>
                      <dd className="text-ink-2 m-0 text-sm leading-relaxed">
                        {faq.a}
                      </dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </Container>
          </section>
        )}

        {/* ---------- closing ---------- */}
        <section className="canvas py-[clamp(3rem,2rem+5vw,6rem)]">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div>
                  <h2 className="max-w-[16ch] text-4xl text-white">
                    {service.ctaTitle}
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-white/80">
                    {service.ctaBody}
                  </p>
                </div>
                <Link
                  href={href("/contact")}
                  className={`px-7 py-4 text-sm font-bold whitespace-nowrap transition-opacity duration-200 hover:opacity-90 ${
                    isGrow
                      ? "bg-grow text-grow-ink"
                      : "bg-platform text-platform-ink"
                  }`}
                >
                  {w.start}
                </Link>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
