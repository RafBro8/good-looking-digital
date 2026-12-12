import Link from "next/link";

import { AnchorHighlight } from "@/components/AnchorHighlight";
import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { QuoteCallout } from "@/components/QuoteCallout";
import { localizedHref, type Locale } from "@/lib/i18n";
import { pathsPl, quotePl, servicePl } from "@/lib/pl";
import { pathContentPl, pathLayoutWords } from "@/lib/pl-paths";
import { INCLUDED_LABEL, quoteHref } from "@/lib/quote";
import { serviceForRow, serviceHrefForRow } from "@/lib/services";
import {
  pathContent,
  paths,
  serviceAnchor,
  site,
  type PathId,
} from "@/lib/site";

/**
 * Shared skeleton for /grow and /platform, in either language. Both buyers get the same structure -
 * offer, services, process, differentiator, questions, call to action - but the
 * accent colour, copy and voice differ, which is the whole point of the split.
 *
 * The service rows are always walked in English, because the row's id, its
 * service page and its quote link are all built from the English name. Only
 * the name a reader sees is swapped for the Polish one.
 */
export function PathPageLayout({
  pathId,
  locale = "en",
  children,
}: {
  pathId: PathId;
  locale?: Locale;
  children?: React.ReactNode;
}) {
  const pl = locale === "pl";
  const path = paths.find((p) => p.id === pathId)!;
  const eyebrow = (pl ? pathsPl : paths).find((p) => p.id === pathId)!.eyebrow;
  const content = pl ? pathContentPl[pathId] : pathContent[pathId];
  const w = pathLayoutWords[locale];
  const href = (to: string) => localizedHref(to, locale);
  const shownName = (name: string) => (pl ? servicePl(name).name : name);
  const isGrow = pathId === "grow";

  const accentText = isGrow ? "text-grow" : "text-platform";
  const accentBg = isGrow
    ? "bg-grow text-grow-ink"
    : "bg-platform text-platform-ink";
  const accentBorder = isGrow ? "border-grow" : "border-platform";

  /**
   * What a row looks like when the address bar is pointing at it.
   *
   * Four footer links landing 50px apart in one price list all look like the
   * same place, so arriving somewhere is not the same as noticing you have.
   * :target marks the row the fragment names, which is also what a shared
   * link needs - someone sent "#logo-and-brand-identity" should see which
   * line the sender meant.
   *
   * The bar is an inset shadow rather than a border so nothing shifts
   * sideways when it appears, and the tint uses the soft accent token, which
   * is defined in both themes.
   */
  const accentTarget = isGrow
    ? "target:bg-grow-soft target:shadow-[inset_3px_0_0_var(--grow)] data-current:bg-grow-soft data-current:shadow-[inset_3px_0_0_var(--grow)]"
    : "target:bg-platform-soft target:shadow-[inset_3px_0_0_var(--platform)] data-current:bg-platform-soft data-current:shadow-[inset_3px_0_0_var(--platform)]";

  return (
    <>
      <SiteHeader locale={locale} />
      <AnchorHighlight />

      <main>
        {/* ---------- hero ---------- */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(2rem,1rem+3vw,3.5rem)]">
          <Container>
            <p
              className={`label rise flex items-center gap-3 before:block before:h-px before:w-7 before:content-[''] ${accentText} ${
                isGrow
                  ? "before:bg-[var(--grow)]"
                  : "before:bg-[var(--platform)]"
              }`}
              style={{ "--delay": "0ms" } as React.CSSProperties}
            >
              {eyebrow}
            </p>

            <h1
              className="rise mt-7 max-w-[14ch] text-5xl"
              style={{ "--delay": "90ms" } as React.CSSProperties}
            >
              {content.heroTitle}
            </h1>

            <p
              className="text-ink-2 rise mt-8 max-w-[46ch] text-xl"
              style={{ "--delay": "170ms" } as React.CSSProperties}
            >
              {content.heroLede}
            </p>

            <div
              className="rise mt-9 flex flex-wrap gap-3"
              style={{ "--delay": "240ms" } as React.CSSProperties}
            >
              <Link
                href={href("/contact")}
                className={`px-6 py-3.5 text-sm font-bold transition-opacity duration-200 hover:opacity-90 ${accentBg}`}
              >
                {content.ctaLabel} →
              </Link>
              <a
                href={site.phoneHref}
                className="border-rule-strong text-ink hover:border-ink border px-6 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200"
              >
                {w.call} {site.phone}
              </a>
              <Link
                href={href(isGrow ? "/platform" : "/grow")}
                className="text-muted hover:text-ink self-center text-sm transition-colors duration-200"
              >
                {w.switchTo[pathId]}
              </Link>
            </div>
          </Container>
        </section>

        {/* ---------- services, and how to get a price ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone={pathId}>{w.getEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[20ch] text-3xl">
                {w.getTitle[pathId]}
              </h2>
              <p className="text-ink-2 measure mt-4">{w.getBody}</p>
            </Reveal>

            <div className="mt-10">
              {path.services.map((service, i) => (
                <Reveal key={service.name} delay={i * 60}>
                  {/* The footer links straight at these rows. scroll-mt
                      clears the sticky header, which is two rows tall on a
                      phone - without it the row lands underneath it. */}
                  <div
                    id={serviceAnchor(service.name)}
                    data-anchor-row=""
                    className={`border-rule grid max-w-[46rem] scroll-mt-36 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-4 border-b py-4 transition-colors duration-500 target:px-3 data-current:px-3 lg:scroll-mt-24 ${accentTarget}`}
                  >
                    <span className="label tnum text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* The name links to the service page where one
                        exists. Platform assessment and Ongoing engineering
                        have none by decision, so they stay plain text rather
                        than pointing at the row they already are. */}
                    {serviceForRow(pathId, service.name) ? (
                      <Link
                        href={href(serviceHrefForRow(pathId, service.name))}
                        className={`text-lg font-semibold tracking-tight underline decoration-[var(--rule-strong)] decoration-1 underline-offset-4 transition-colors duration-200 ${accentText} hover:decoration-current`}
                      >
                        {shownName(service.name)}
                      </Link>
                    ) : (
                      <span className="text-lg font-semibold tracking-tight">
                        {shownName(service.name)}
                      </span>
                    )}
                    {service.includedWith ? (
                      <span className="label text-muted whitespace-nowrap">
                        {pl ? quotePl.included : INCLUDED_LABEL}
                      </span>
                    ) : (
                      <Link
                        href={href(quoteHref(service.name))}
                        className={`label whitespace-nowrap transition-opacity duration-200 hover:opacity-75 ${accentText}`}
                        aria-label={w.quoteFor(shownName(service.name))}
                      >
                        {w.quote}
                      </Link>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <QuoteCallout
                tone={pathId}
                locale={locale}
                className="mt-10 max-w-[46rem]"
                heading={w.calloutHeading[pathId]}
              />
            </Reveal>
          </Container>
        </section>

        {/* ---------- differentiator ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <div className="grid items-start gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <Reveal>
                <Eyebrow tone={pathId}>{content.featureEyebrow}</Eyebrow>
                <h2 className="mt-3 max-w-[18ch] text-3xl">
                  {content.featureTitle}
                </h2>
                <p className="text-ink-2 mt-5 max-w-[44ch]">
                  {content.featureBody}
                </p>
              </Reveal>

              <Reveal delay={120}>
                <ul className={`border-t-2 pt-4 ${accentBorder}`}>
                  {content.featurePoints.map((point) => (
                    <li
                      key={point}
                      className="border-rule text-ink-2 grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3 border-b py-3 text-sm"
                    >
                      <span aria-hidden="true" className={accentText}>
                        →
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* The rest of it lives on the service page. This block is a
                    summary on a page somebody is skimming, so the detail goes
                    one click away rather than into the skim. */}
                {content.featureHref && (
                  <Link
                    href={href(content.featureHref)}
                    className={`${accentText} mt-5 inline-block text-sm font-semibold transition-opacity duration-200 hover:opacity-80`}
                  >
                    {w.inFull}
                  </Link>
                )}
              </Reveal>
            </div>
          </Container>
        </section>

        {/* ---------- process ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone={pathId}>{content.processTitle}</Eyebrow>
              <h2 className="mt-3 max-w-[20ch] text-3xl">
                {w.processTitle[pathId]}
              </h2>
            </Reveal>

            <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {content.process.map((step, i) => (
                <Reveal key={step.title} delay={i * 90}>
                  <li className="border-rule flex h-full flex-col gap-3 border-t-2 pt-4 lg:border-t-2">
                    <span className={`label tnum ${accentText}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl">{step.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {step.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>

        {/* page-specific block, injected by each route */}
        {children}

        {/* ---------- questions ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone={pathId}>{w.faqEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[20ch] text-3xl">{w.faqTitle}</h2>
            </Reveal>

            <dl className="mt-10 max-w-[52rem]">
              {content.faqs.map((faq, i) => (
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

        {/* ---------- closing ---------- */}
        <section className="canvas py-[clamp(3rem,2rem+5vw,6rem)]">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div>
                  <h2 className="max-w-[16ch] text-4xl text-white">
                    {content.ctaTitle}
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-white/80">
                    {content.ctaBody}
                  </p>
                </div>
                <Link
                  href={href("/contact")}
                  className={`px-7 py-4 text-sm font-bold whitespace-nowrap transition-opacity duration-200 hover:opacity-90 ${accentBg}`}
                >
                  {content.ctaLabel} →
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
