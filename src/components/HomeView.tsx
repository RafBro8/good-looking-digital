import Link from "next/link";

import { Container, Eyebrow } from "@/components/ui";
import { PathCard } from "@/components/PathCard";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TestRunPanel } from "@/components/TestRunPanel";
import { WorkTeaser } from "@/components/WorkTeaser";
import { localizedHref, type Locale } from "@/lib/i18n";
import {
  capabilitiesPl,
  homePl,
  pathsPl,
  proofPointsPl,
  sitePl,
} from "@/lib/pl";
import {
  capabilities,
  home,
  openingHours,
  paths,
  proofPoints,
  serviceArea,
  site,
} from "@/lib/site";

/**
 * The home page, in either language. The English page at / and the Polish
 * one at /pl are this one layout with a different set of words, so a change
 * to the design lands in both at once.
 *
 * The test panel is the one part left in English on the Polish page, on
 * purpose: its rows are the real names of real tests, and translating them
 * would turn instrumentation into copy.
 */
/**
 * The business itself, stated once on the page that represents it.
 *
 * Same shape as the town pages, which describe the business in relation to one
 * town; this is the whole service area. No aggregateRating, for the same
 * reason as there: there are no reviews, and inventing them is a manual action
 * waiting to happen.
 */
function jsonLdFor(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.legalName,
    alternateName: site.name,
    description: locale === "pl" ? sitePl.description : site.description,
    url: locale === "pl" ? `${site.url}/pl` : site.url,
    knowsLanguage: ["en", "pl"],
    telephone: site.phone,
    email: site.email,
    openingHoursSpecification: openingHours,
    image: `${site.url}/brand/og-default.png`,
    logo: `${site.url}/brand/mark-1024.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mokena",
      addressRegion: "IL",
      addressCountry: "US",
    },
    areaServed: serviceArea.map((name) => ({
      "@type": "City",
      name,
      addressRegion: "IL",
    })),
  };
}

export function HomeView({ locale }: { locale: Locale }) {
  const pl = locale === "pl";
  const copy = pl ? homePl : home;
  const caps = pl ? capabilitiesPl : capabilities;
  const doors = pl ? pathsPl : paths;
  const proof = pl ? proofPointsPl : proofPoints;
  const href = (path: string) => localizedHref(path, locale);

  return (
    <>
      <script
        type="application/ld+json"
        // Built from our own constants, never from user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFor(locale)) }}
      />

      <SiteHeader locale={locale} />

      <main>
        {/* ================= hero =================
            Variant 2's composition at Variant 1's headline scale: the index
            column stands in for the photograph we deliberately do not have,
            and the two coloured buttons route both buyers immediately. */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(2rem,1rem+3vw,3.5rem)]">
          <Container>
            <div className="grid items-end gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
              <div>
                <p
                  className="label text-muted rise flex items-center gap-3 before:block before:h-px before:w-7 before:bg-[var(--grow)] before:content-['']"
                  style={{ "--delay": "0ms" } as React.CSSProperties}
                >
                  {copy.regionLine}
                </p>

                <h1
                  className="rise mt-7 max-w-[13ch] text-6xl"
                  style={{ "--delay": "90ms" } as React.CSSProperties}
                >
                  {copy.heading.lead}{" "}
                  <em className="text-grow not-italic">
                    {copy.heading.emphasis}
                  </em>
                  {copy.heading.tail}
                </h1>

                <p
                  className="text-ink-2 rise mt-8 max-w-[40ch] text-xl"
                  style={{ "--delay": "170ms" } as React.CSSProperties}
                >
                  {copy.intro}
                </p>

                <div
                  className="rise mt-9 flex flex-wrap gap-3"
                  style={{ "--delay": "240ms" } as React.CSSProperties}
                >
                  <Link
                    href={href("/grow")}
                    className="bg-grow text-grow-ink px-6 py-3.5 text-sm font-bold transition-opacity duration-200 hover:opacity-90"
                  >
                    {copy.growCta} →
                  </Link>
                  <Link
                    href={href("/platform")}
                    className="bg-platform text-platform-ink px-6 py-3.5 text-sm font-bold transition-opacity duration-200 hover:opacity-90"
                  >
                    {copy.platformCta} →
                  </Link>
                </div>
              </div>

              {/* The index - typography doing the job an image would */}
              <ol
                className="border-ink rise border-t-2 pt-3"
                style={{ "--delay": "320ms" } as React.CSSProperties}
              >
                {caps.map((capability, i) => (
                  <li
                    key={capability.name}
                    className="border-rule grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-3 border-b py-2.5"
                  >
                    <span className="label tnum text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-sm font-semibold tracking-tight ${
                        capability.path === "grow"
                          ? "text-grow"
                          : capability.path === "platform"
                            ? "text-platform"
                            : "text-ink"
                      }`}
                    >
                      {capability.name}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Container>

          {/* Ticker - the industries and systems we build for */}
          <div className="border-rule mt-[clamp(2rem,1.5rem+2.5vw,3.25rem)] overflow-hidden border-y py-3.5 whitespace-nowrap">
            <div className="ticker-track">
              {[0, 1].map((pass) => (
                <span
                  key={pass}
                  className="label text-muted"
                  aria-hidden={pass === 1}
                >
                  {copy.ticker.join("  ·  ")}
                  {"  ·  "}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ============= canvas + the split =============
            The two doors overlap the canvas rather than sitting below it -
            the layering is what stops this reading as a stack of boxes. */}
        <section id="paths" className="relative">
          <div
            className="canvas h-[clamp(11rem,7rem+18vw,22rem)] w-full"
            aria-hidden="true"
          />

          <Container>
            <div className="relative -mt-[clamp(6rem,4rem+10vw,13rem)]">
              <Reveal>
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="text-2xl text-white drop-shadow-sm">
                    {copy.pathsTitle}
                  </h2>
                  <p className="label text-white/80">{copy.pathsLabel}</p>
                </div>
              </Reveal>

              <div className="border-rule bg-rule grid gap-px border shadow-[var(--shadow-md)] sm:grid-cols-2">
                {doors.map((path, i) => (
                  <Reveal key={path.id} delay={i * 110}>
                    <PathCard path={path} locale={locale} />
                  </Reveal>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ================= proof ================= */}
        <section className="py-[clamp(3rem,2rem+4vw,5.5rem)]">
          <Container>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {proof.map((point, i) => (
                <Reveal key={point.figure} delay={i * 80}>
                  <p className="font-display text-ink text-4xl leading-none font-semibold tracking-tight">
                    {point.figure}
                  </p>
                  <p className="text-muted mt-3 max-w-[22ch] text-sm">
                    {point.note}
                  </p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ================= showcase ================= */}
        <WorkTeaser locale={locale} />

        {/* ================= capabilities ================= */}
        <section className="border-rule border-t py-[clamp(3rem,2rem+4vw,5.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow>{copy.capabilitiesEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[18ch] text-3xl">
                {copy.capabilitiesTitle}
              </h2>
            </Reveal>

            <div className="mt-12">
              {caps.map((capability, i) => (
                <Reveal key={capability.name} delay={i * 60}>
                  <div className="border-rule group grid items-baseline gap-x-8 gap-y-2 border-b py-6 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.6fr)]">
                    <span className="label tnum text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className={`text-xl transition-colors duration-200 ${
                        capability.path === "grow"
                          ? "group-hover:text-grow"
                          : capability.path === "platform"
                            ? "group-hover:text-platform"
                            : "group-hover:text-ink-2"
                      }`}
                    >
                      {capability.name}
                    </h3>
                    <p className="text-ink-2 text-sm leading-relaxed">
                      {capability.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ================= proof panel ================= */}
        <section className="border-rule border-t py-[clamp(3rem,2rem+4vw,5.5rem)]">
          <Container>
            <div className="grid items-center gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
              <Reveal>
                <Eyebrow tone="platform">{copy.proofEyebrow}</Eyebrow>
                <h2 className="mt-3 max-w-[16ch] text-3xl">
                  {copy.proofTitle}
                </h2>
                <p className="text-ink-2 mt-5 max-w-[42ch]">
                  {copy.proofBody[0]}
                </p>
                <p className="text-ink-2 mt-4 max-w-[42ch]">
                  {copy.proofBody[1]}
                </p>
                <Link
                  href={href("/platform")}
                  className="text-platform mt-7 inline-block text-sm font-semibold hover:opacity-75"
                >
                  {copy.proofLink} →
                </Link>
              </Reveal>

              <Reveal delay={120}>
                <TestRunPanel />
              </Reveal>
            </div>
          </Container>
        </section>

        {/* ================= closing ================= */}
        <section className="canvas py-[clamp(3.5rem,2rem+6vw,7rem)]">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div>
                  <h2 className="max-w-[16ch] text-4xl text-white">
                    {copy.closingTitle.lead}{" "}
                    <em className="text-grow not-italic">
                      {copy.closingTitle.emphasis}
                    </em>
                    {copy.closingTitle.tail}
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-white/80">
                    {copy.closingBody}
                  </p>
                </div>
                <Link
                  href={href("/contact")}
                  className="bg-grow text-grow-ink px-7 py-4 text-sm font-bold whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
                >
                  {copy.closingCta} →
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
