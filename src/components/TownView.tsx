import Link from "next/link";

import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkCard } from "@/components/WorkCard";
import { localizedHref, polishPathFor, type Locale } from "@/lib/i18n";
import { projectPl, sitePl, workTeaserPl } from "@/lib/pl";
import { growServiceLinksPl, townHrefPl } from "@/lib/pl-towns";
import { openingHours, site } from "@/lib/site";
import {
  growServiceLinks,
  townHref,
  townWork,
  type TownDetail,
} from "@/lib/towns";
import { workTeaser } from "@/lib/work";

/**
 * The words the layout itself carries, in both languages. Polish keeps each
 * town's name in the nominative ("w miejscowości Mokena") wherever the name
 * is dropped into a fixed phrase, because declining seven English place
 * names by rule would get some of them wrong; the copy in pl-towns-copy.ts,
 * written by hand, declines them the way people say them.
 */
const words = {
  en: {
    eyebrow: (name: string) => `${name}, Illinois · Local web designer`,
    heading: (name: string) => `Website design in ${name}`,
    recent: "Recent work",
    builtBy: "Built by Good Looking Digital",
    allWork: workTeaser.cta,
    demos: (name: string) =>
      `Live sites and applications you can open right now. They are our own demos and products rather than ${name} clients, and when we finish a job here, it goes on this page.`,
    whatWeDo: (name: string) => `What we do for ${name} businesses`,
    whatWeDoBody:
      "What each one involves is on its own page, and every one gets a fixed quote sized to your business. Nothing here is a package you have to take whole.",
    questions: (name: string) => `Questions from ${name}`,
    nearby: "Also working in",
    reach: site.reach,
    start: "Start a project →",
  },
  pl: {
    eyebrow: (name: string) => `${name}, Illinois · Lokalny projektant stron`,
    heading: (name: string) => `Strony internetowe w miejscowości ${name}`,
    recent: "Ostatnie realizacje",
    builtBy: "Zbudowane przez Good Looking Digital",
    allWork: workTeaserPl.cta,
    demos: (name: string) =>
      `Działające strony i aplikacje, które możesz otworzyć od razu. To nasze własne wersje demonstracyjne i produkty, a nie klienci z miejscowości ${name}. Gdy skończymy tu pierwsze zlecenie, pojawi się na tej stronie.`,
    whatWeDo: (name: string) => `Co robimy dla firm z miejscowości ${name}`,
    whatWeDoBody:
      "Co obejmuje każda z usług, opisujemy na jej własnej stronie, a każda dostaje stałą wycenę dopasowaną do Twojej firmy. Nic tu nie jest pakietem, który trzeba brać w całości.",
    questions: (name: string) => `Pytania z miejscowości ${name}`,
    nearby: "Pracujemy też w okolicy",
    reach: sitePl.reach,
    start: "Zacznij projekt →",
  },
} as const;

/**
 * A town page, in either language. The Polish page passes the town with its
 * words swapped in (see pl-towns.ts); the name, the neighbours and the three
 * projects stay as they are in towns.ts.
 */
export function TownView({
  town,
  locale,
}: {
  town: TownDetail;
  locale: Locale;
}) {
  const w = words[locale];
  const href = (path: string) => localizedHref(path, locale);
  const englishPath = `/${town.slug}`;
  const pagePath =
    locale === "pl" ? (polishPathFor(englishPath) ?? englishPath) : englishPath;

  const services = locale === "pl" ? growServiceLinksPl() : growServiceLinks();
  const work = locale === "pl" ? townWork(town).map(projectPl) : townWork(town);
  const nearbyHref = locale === "pl" ? townHrefPl : townHref;

  /**
   * Says where the business is and where it works, and stops there.
   *
   * areaServed lists the towns rather than drawing a radius, because the towns
   * are what we can honestly claim. No aggregateRating: there are no reviews,
   * and inventing them is a manual action waiting to happen.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.legalName,
    description: town.metaDescription,
    inLanguage: locale,
    url: `${site.url}${pagePath}`,
    telephone: site.phone,
    email: site.email,
    openingHoursSpecification: openingHours,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mokena",
      addressRegion: "IL",
      addressCountry: "US",
    },
    areaServed: [town.name, ...town.nearby].map((name) => ({
      "@type": "City",
      name,
      addressRegion: "IL",
    })),
  };

  /**
   * The questions on the page, marked up as what they are. Google no longer
   * shows FAQ answers as expandable results for most sites, so this is not a
   * bid for a rich result: it tells search engines, and the AI summaries built
   * on them, plainly which question each answer belongs to.
   */
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: town.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Built from our own constants, never from user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, faqLd]) }}
      />

      <SiteHeader locale={locale} />

      <main>
        {/* ---------- hero ---------- */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(2rem,1rem+3vw,3.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone="grow">{w.eyebrow(town.name)}</Eyebrow>
              <h1 className="mt-3 max-w-[20ch] text-4xl">
                {w.heading(town.name)}
              </h1>
              <p className="text-ink-2 measure mt-6 text-lg">{town.lede}</p>
            </Reveal>
          </Container>
        </section>

        {/* ---------- why here ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              {town.local.map((item, i) => (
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

        {/* ---------- recent work ----------
            Proof rather than promises: three live projects, picked per town.
            Labelled as our own work, because none of them is a client from
            this town yet, and a page that implied otherwise would be lying
            in the one place a visitor is most likely to check. */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                <div>
                  <Eyebrow tone="grow">{w.recent}</Eyebrow>
                  <h2 className="mt-3 text-2xl">{w.builtBy}</h2>
                </div>
                <Link
                  href={href("/work")}
                  className="text-ink hover:text-muted text-sm font-semibold transition-colors duration-200"
                >
                  {w.allWork} &rarr;
                </Link>
              </div>
              <p className="text-ink-2 measure mt-4">{w.demos(town.name)}</p>
            </Reveal>

            <ul className="mt-8 grid gap-x-8 gap-y-9 sm:grid-cols-3">
              {work.map((project, i) => (
                <Reveal key={project.id} delay={i * 70}>
                  <li className="list-none">
                    <WorkCard project={project} locale={locale} />
                  </li>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>

        {/* ---------- what we do, linked out ----------
            Deliberately names and links, and describes nothing. The
            description belongs on the service page; repeating it here is how
            seven town pages become seven copies of the same content. */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone="grow">{w.whatWeDo(town.name)}</Eyebrow>
              <p className="text-ink-2 measure mt-4">{w.whatWeDoBody}</p>
            </Reveal>

            <ul className="mt-8 grid max-w-[46rem] gap-x-10 sm:grid-cols-2">
              {services.map((service, i) => (
                <Reveal key={service.href} delay={i * 50}>
                  <li className="border-rule border-b py-3">
                    <Link
                      href={service.href}
                      className="text-grow text-base font-semibold hover:opacity-75"
                    >
                      {service.name} →
                    </Link>
                  </li>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>

        {/* ---------- questions ----------
            Practical, and different on every town page. A shared FAQ copied
            onto seven URLs is the same doorway problem as a shared service
            description, so these are checked for overlap by
            e2e/town-pages.spec.ts alongside the local sections. */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone="grow">{w.questions(town.name)}</Eyebrow>
            </Reveal>
            <div className="mt-6 grid max-w-[46rem] gap-y-6">
              {town.faqs.map((faq, i) => (
                <Reveal key={faq.q} delay={i * 60}>
                  <div className="border-rule border-t pt-4">
                    <h2 className="text-lg font-semibold tracking-tight">
                      {faq.q}
                    </h2>
                    <p className="text-ink-2 mt-2 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ---------- nearby ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone="grow">{w.nearby}</Eyebrow>
              {/* Neighbours link to their own page where there is one. It
                  is how these pages reach each other at all - nothing else
                  on the site points from one town to the next. */}
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {town.nearby.map((name) => {
                  const link = nearbyHref(name);
                  return (
                    <li key={name} className="label text-ink">
                      {link ? (
                        <Link
                          href={link}
                          className="hover:text-grow transition-colors duration-200"
                        >
                          {name}
                        </Link>
                      ) : (
                        name
                      )}
                    </li>
                  );
                })}
                <li className="label text-muted">{w.reach}</li>
              </ul>
            </Reveal>
          </Container>
        </section>

        {/* ---------- closing ---------- */}
        <section className="canvas py-[clamp(3rem,2rem+5vw,6rem)]">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div>
                  <h2 className="max-w-[16ch] text-4xl text-white">
                    {town.ctaTitle}
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-white/80">
                    {town.ctaBody}
                  </p>
                </div>
                <Link
                  href={href("/contact")}
                  className="bg-grow text-grow-ink px-7 py-4 text-sm font-bold whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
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
