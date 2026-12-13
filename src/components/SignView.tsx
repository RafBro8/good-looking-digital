import Link from "next/link";

import { Button, Container, Eyebrow, Section } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { localizedHref, type Locale } from "@/lib/i18n";
import { signingPl, signWords } from "@/lib/pl-sign";
import { signing as signingEn, site } from "@/lib/site";

/** The signing page, in either language. Words live in pl-sign.ts. */
export function SignView({ locale }: { locale: Locale }) {
  const signing = locale === "pl" ? signingPl : signingEn;
  const w = signWords[locale];
  return (
    <>
      <SiteHeader locale={locale} />

      <main>
        {/* ---------- hero ---------- */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(2rem,1rem+3vw,3.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow tone="grow">{signing.eyebrow}</Eyebrow>
              <h1 className="mt-3 max-w-[18ch] text-4xl">{signing.title}</h1>
              <p className="text-ink-2 measure mt-6 text-lg">{signing.lede}</p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button
                  href={signing.toolUrl}
                  tone="grow"
                  target="_blank"
                  rel="noopener"
                >
                  {w.open}
                </Button>
                <p className="text-muted text-sm">
                  {w.opensIn(signing.toolName)}
                </p>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* ---------- how it works ---------- */}
        <Section divided>
          <Container>
            <Reveal>
              <Eyebrow>{w.howEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[22ch] text-3xl">{w.howTitle}</h2>
            </Reveal>

            <ol className="mt-10 grid gap-10 md:grid-cols-3">
              {signing.steps.map((step, index) => (
                <li key={step.title}>
                  <Reveal delay={index * 80}>
                    <p className="label text-grow">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                    <p className="text-ink-2 mt-2 text-sm leading-relaxed">
                      {step.body}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        {/* ---------- install it ---------- */}
        <Section divided>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <Reveal>
                <Eyebrow>{w.installEyebrow}</Eyebrow>
                <h2 className="mt-3 max-w-[20ch] text-3xl">{w.installTitle}</h2>
                <p className="text-ink-2 mt-5 text-sm leading-relaxed">
                  {w.installBody}
                </p>
                <p className="text-muted mt-4 text-sm leading-relaxed">
                  {w.installNote}
                </p>
              </Reveal>

              <Reveal delay={80}>
                <dl className="divide-rule divide-y">
                  {signing.install.map((option) => (
                    <div key={option.where} className="py-4 first:pt-0">
                      <dt className="text-sm font-semibold">{option.where}</dt>
                      <dd className="text-ink-2 mt-1 text-sm leading-relaxed">
                        {option.how}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* ---------- why it is private ---------- */}
        <Section divided>
          <Container>
            <Reveal>
              <Eyebrow>{w.whyEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[24ch] text-3xl">{w.whyTitle}</h2>
            </Reveal>

            <ul className="measure mt-8 grid gap-4">
              {signing.privacy.map((point, index) => (
                <li key={point}>
                  <Reveal delay={index * 70}>
                    <p className="text-ink-2 flex gap-3 text-base leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="bg-grow mt-2.5 block h-px w-5 shrink-0"
                      />
                      {point}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal delay={240}>
              <p className="text-muted measure mt-8 text-sm leading-relaxed">
                {w.whyNote}
              </p>
            </Reveal>
          </Container>
        </Section>

        {/* ---------- the lead line ---------- */}
        <Section divided>
          <Container>
            <Reveal>
              <div className="border-rule bg-surface-2 border p-[clamp(1.75rem,1rem+3vw,3rem)]">
                <Eyebrow tone="platform">{w.businessEyebrow}</Eyebrow>
                <h2 className="mt-3 max-w-[26ch] text-2xl">
                  {w.businessTitle}
                </h2>
                <p className="text-ink-2 measure mt-4 text-base leading-relaxed">
                  {w.businessBody}
                </p>
                <div className="mt-6">
                  <Button
                    href={localizedHref("/contact", locale)}
                    variant="outline"
                    tone="platform"
                  >
                    {w.businessCta}
                  </Button>
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>

        {/* ---------- back out ---------- */}
        <Section divided>
          <Container>
            <p className="text-muted text-sm">
              {w.stuck}{" "}
              <Link
                href={localizedHref("/contact", locale)}
                className="text-ink hover:text-grow underline underline-offset-4"
              >
                {w.stuckLink}
              </Link>{" "}
              {w.stuckCall(site.phone)}
            </p>
          </Container>
        </Section>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
