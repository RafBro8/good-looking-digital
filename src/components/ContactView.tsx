import { Container, Eyebrow } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { Locale } from "@/lib/i18n";
import { contactWords } from "@/lib/pl-contact";
import { site } from "@/lib/site";

/** The contact page, in either language. Words live in pl-contact.ts. */
export function ContactView({ locale }: { locale: Locale }) {
  const w = contactWords[locale];
  return (
    <>
      <SiteHeader locale={locale} />

      <main>
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(2rem,1rem+3vw,3.5rem)]">
          <Container>
            <p
              className="label text-muted rise flex items-center gap-3 before:block before:h-px before:w-7 before:bg-[var(--grow)] before:content-['']"
              style={{ "--delay": "0ms" } as React.CSSProperties}
            >
              {w.eyebrow(site.base)}
            </p>

            <h1
              className="rise mt-7 max-w-[14ch] text-5xl"
              style={{ "--delay": "90ms" } as React.CSSProperties}
            >
              {w.title}
            </h1>

            <p
              className="text-ink-2 rise mt-8 max-w-[46ch] text-xl"
              style={{ "--delay": "170ms" } as React.CSSProperties}
            >
              {w.lede}
            </p>

            <div
              className="rise mt-10"
              style={{ "--delay": "240ms" } as React.CSSProperties}
            >
              <a
                href={`mailto:${site.email}`}
                className="font-display text-ink hover:text-grow text-lg [overflow-wrap:anywhere] transition-colors duration-200 sm:text-2xl md:text-3xl"
              >
                {site.email}
              </a>
            </div>
          </Container>
        </section>

        {/* The form. Source is tagged so a QR code or campaign can be told
            apart from someone who simply found the page. Every "Get a quote"
            link on the site lands here (#quote), with the service filled in. */}
        <section
          id="quote"
          className="border-rule scroll-mt-24 border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]"
        >
          <Container>
            <div className="grid gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <Reveal>
                <Eyebrow tone="grow">{w.formEyebrow}</Eyebrow>
                <h2 className="mt-3 max-w-[16ch] text-3xl">{w.formTitle}</h2>
                <p className="text-ink-2 mt-5 max-w-[40ch]">{w.formBody}</p>
              </Reveal>

              <Reveal delay={110}>
                <LeadForm source="contact-page" locale={locale} />
              </Reveal>
            </div>
          </Container>
        </section>

        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <div className="grid gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-2">
              <Reveal>
                <Eyebrow tone="grow">{w.helpsEyebrow}</Eyebrow>
                <h2 className="mt-3 max-w-[18ch] text-3xl">{w.helpsTitle}</h2>
                <p className="text-ink-2 mt-5 max-w-[42ch]">{w.helpsBody}</p>
                <p className="text-muted mt-4 max-w-[42ch] text-sm">
                  {w.helpsNote}
                </p>
              </Reveal>

              <Reveal delay={120}>
                <ul className="border-ink border-t-2 pt-4">
                  {w.helpful.map((item) => (
                    <li
                      key={item}
                      className="border-rule text-ink-2 grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3 border-b py-3 text-sm"
                    >
                      <span aria-hidden="true" className="text-grow">
                        →
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* There was a Service area section here, listing the same towns the
            footer's Serving column lists two inches below it. One of them had
            to go and the footer's is on every page, so this one did. */}
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
