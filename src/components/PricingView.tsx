import Link from "next/link";

import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { QuoteCallout } from "@/components/QuoteCallout";
import { localizedHref, type Locale } from "@/lib/i18n";
import { pathsPl, quotePl, servicePl } from "@/lib/pl";
import {
  carePlansPl,
  pricingFactorsPl,
  pricingFaqsPl,
  pricingPrinciplesPl,
  pricingWords,
} from "@/lib/pl-pricing";
import { INCLUDED_LABEL, QUOTE_TERMS, quoteHref } from "@/lib/quote";
import {
  carePlans,
  paths,
  pricingFactors,
  pricingFaqs,
  pricingPrinciples,
  site,
} from "@/lib/site";

/**
 * The pricing page, in either language. Service rows are walked in English,
 * so each quote link names the service the way the form expects, and only
 * the name a reader sees is Polish.
 */
export function PricingView({ locale }: { locale: Locale }) {
  const pl = locale === "pl";
  const w = pricingWords[locale];
  const href = (to: string) => localizedHref(to, locale);
  const shownName = (name: string) => (pl ? servicePl(name).name : name);
  const principles = pl ? pricingPrinciplesPl : pricingPrinciples;
  const plans = pl ? carePlansPl : carePlans;
  const factors = pl ? pricingFactorsPl : pricingFactors;
  const faqs = pl ? pricingFaqsPl : pricingFaqs;
  const terms = pl ? quotePl.terms : QUOTE_TERMS;

  return (
    <>
      <SiteHeader locale={locale} />

      <main>
        {/* ---------- hero ---------- */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(2rem,1rem+3vw,3.5rem)]">
          <Container>
            <p
              className="label text-muted rise flex items-center gap-3 before:block before:h-px before:w-7 before:bg-[var(--grow)] before:content-['']"
              style={{ "--delay": "0ms" } as React.CSSProperties}
            >
              {w.heroEyebrow}
            </p>

            <h1
              className="rise mt-7 max-w-[14ch] text-5xl"
              style={{ "--delay": "90ms" } as React.CSSProperties}
            >
              {w.heroTitle}
            </h1>

            <p
              className="text-ink-2 rise mt-8 max-w-[48ch] text-xl"
              style={{ "--delay": "170ms" } as React.CSSProperties}
            >
              {w.heroLede}
            </p>

            <div
              className="rise mt-9 flex flex-wrap items-center gap-3"
              style={{ "--delay": "240ms" } as React.CSSProperties}
            >
              <Link
                href={href(quoteHref())}
                className="bg-grow text-grow-ink px-6 py-3.5 text-sm font-bold transition-opacity duration-200 hover:opacity-90"
              >
                {w.quoteCta}
              </Link>
              <a
                href={site.phoneHref}
                className="border-rule-strong text-ink hover:border-ink border px-6 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200"
              >
                {w.call} {site.phone}
              </a>
              <span className="label text-grow">{terms.join(" · ")}</span>
            </div>
          </Container>
        </section>

        {/* ---------- how pricing works ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow>{w.howEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[20ch] text-3xl">{w.howTitle}</h2>
            </Reveal>

            <div className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-3">
              {principles.map((principle, i) => (
                <Reveal key={principle.title} delay={i * 90}>
                  <div className="border-ink flex h-full flex-col gap-3 border-t-2 pt-4">
                    <span className="label tnum text-grow">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl">{principle.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {principle.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ---------- from first message to fixed price ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone="grow">{w.stepsEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[22ch] text-3xl">{w.stepsTitle}</h2>
            </Reveal>

            <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {w.steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 90}>
                  <li className="border-rule flex h-full flex-col gap-3 border-t-2 pt-4">
                    <span className="label tnum text-grow">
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

        {/* ---------- the two service lists ---------- */}
        {paths.map((path) => {
          const isGrow = path.id === "grow";
          const shown = pl ? pathsPl.find((p) => p.id === path.id)! : path;
          return (
            <section
              key={path.id}
              className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]"
            >
              <Container>
                <Reveal>
                  <Eyebrow tone={path.id}>{shown.eyebrow}</Eyebrow>
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                    <h2 className="text-3xl">{shown.title}</h2>
                    <Link
                      href={href(path.href)}
                      className={`text-sm font-semibold hover:opacity-75 ${
                        isGrow ? "text-grow" : "text-platform"
                      }`}
                    >
                      {w.includes}
                    </Link>
                  </div>
                </Reveal>

                <div className="mt-8">
                  {path.services.map((service, i) => (
                    <Reveal key={service.name} delay={i * 50}>
                      <div className="border-rule flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b py-4">
                        <span className="text-lg font-semibold tracking-tight">
                          {shownName(service.name)}
                        </span>
                        {service.includedWith ? (
                          <span className="label text-muted whitespace-nowrap">
                            {pl ? quotePl.included : INCLUDED_LABEL}
                          </span>
                        ) : (
                          <Link
                            href={href(quoteHref(service.name))}
                            aria-label={w.quoteFor(shownName(service.name))}
                            className={`label whitespace-nowrap transition-opacity duration-200 hover:opacity-75 ${
                              isGrow ? "text-grow" : "text-platform"
                            }`}
                          >
                            {w.quote}
                          </Link>
                        )}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </Container>
            </section>
          );
        })}

        {/* ---------- care plans ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow>{w.careEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[22ch] text-3xl">{w.careTitle}</h2>
              <p className="text-ink-2 measure mt-4">{w.careBody}</p>
            </Reveal>

            <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {plans.map((plan, i) => (
                <Reveal key={plan.name} delay={i * 90}>
                  <div
                    className={`flex h-full flex-col gap-4 border-t-2 pt-5 ${
                      plan.featured ? "border-grow" : "border-rule-strong"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl">{plan.name}</h3>
                      {plan.featured && (
                        <span className="label text-grow">{w.mostChosen}</span>
                      )}
                    </div>

                    <p className="text-muted text-sm leading-relaxed">
                      {plan.forWho}
                    </p>

                    <ul className="mt-1 flex flex-col">
                      {plan.includes.map((item) => (
                        <li
                          key={item}
                          className="border-rule text-ink-2 grid grid-cols-[1rem_minmax(0,1fr)] gap-2.5 border-b py-2.5 text-sm"
                        >
                          <span aria-hidden="true" className="text-grow">
                            →
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <QuoteCallout
                className="mt-12"
                locale={locale}
                heading={w.careCalloutHeading}
                body={w.careCalloutBody}
                service="Hosting and care"
              />
            </Reveal>
          </Container>
        </section>

        {/* ---------- what moves the number ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <div className="grid gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <Reveal>
                <Eyebrow tone="platform">{w.factorsEyebrow}</Eyebrow>
                <h2 className="mt-3 max-w-[18ch] text-3xl">{w.factorsTitle}</h2>
                <p className="text-ink-2 mt-5 max-w-[42ch]">{w.factorsBody}</p>
              </Reveal>

              <Reveal delay={120}>
                <div className="border-ink border-t-2 pt-4">
                  {factors.map((row) => (
                    <div
                      key={row.factor}
                      className="border-rule flex items-baseline justify-between gap-4 border-b py-3"
                    >
                      <span className="text-ink-2 text-sm">{row.factor}</span>
                      <span className="label text-muted whitespace-nowrap">
                        {row.effect}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* ---------- questions ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow>{w.faqEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[20ch] text-3xl">{w.faqTitle}</h2>
            </Reveal>

            <dl className="mt-10 max-w-[52rem]">
              {faqs.map((faq, i) => (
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
                    {w.closingTitle}
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-white/80">
                    {w.closingBody}
                  </p>
                </div>
                <Link
                  href={href(quoteHref())}
                  className="bg-grow text-grow-ink px-7 py-4 text-sm font-bold whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
                >
                  {w.quoteCta}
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
