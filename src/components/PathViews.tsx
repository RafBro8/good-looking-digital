import { Container, Eyebrow } from "@/components/ui";
import { PathPageLayout } from "@/components/PathPageLayout";
import { Reveal } from "@/components/Reveal";
import { TestRunPanel } from "@/components/TestRunPanel";
import type { Locale } from "@/lib/i18n";
import { growExtraWords, platformExtraWords, stackPl } from "@/lib/pl-paths";
import { serviceArea, stack } from "@/lib/site";

/**
 * The Grow page, in either language: the shared layout plus where we work.
 * Town names stay as they are in both.
 */
export function GrowView({ locale }: { locale: Locale }) {
  const w = growExtraWords[locale];
  return (
    <PathPageLayout pathId="grow" locale={locale}>
      {/* Service area - the local-trust signal, and the seed for the
          per-town landing pages built in Stage 07. */}
      <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
        <Container>
          <Reveal>
            <Eyebrow tone="grow">{w.eyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-[20ch] text-3xl">{w.title}</h2>
            <p className="text-ink-2 measure mt-4">{w.body}</p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {serviceArea.map((town) => (
                <li key={town} className="label text-ink">
                  {town}
                </li>
              ))}
              <li className="label text-muted">{w.more}</li>
            </ul>
          </Reveal>
        </Container>
      </section>
    </PathPageLayout>
  );
}

/**
 * The Platform page, in either language. The test panel stays English on the
 * Polish page, as it does on the Polish home page: its lines are the real test
 * names, and translating them would make it a picture of a test run rather
 * than a copy of one.
 */
export function PlatformView({ locale }: { locale: Locale }) {
  const w = platformExtraWords[locale];
  const groups = locale === "pl" ? stackPl : stack;
  return (
    <PathPageLayout pathId="platform" locale={locale}>
      {/* The proof panel and the assessment scope - the two things that turn a
          technical browser into a technical enquiry. */}
      <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
        <Container>
          <div className="grid items-center gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <Reveal>
              <Eyebrow tone="platform">{w.runEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[18ch] text-3xl">{w.runTitle}</h2>
              <p className="text-ink-2 mt-5 max-w-[44ch]">{w.runBody}</p>
            </Reveal>

            <Reveal delay={120}>
              <TestRunPanel />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* The stack, where a technical reader will look for it - not buried
          in an FAQ three screens further down. */}
      <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
        <Container>
          <Reveal>
            <Eyebrow tone="platform">{w.stackEyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-[20ch] text-3xl">{w.stackTitle}</h2>
            <p className="text-ink-2 measure mt-4">{w.stackBody}</p>
          </Reveal>

          <div className="mt-10 flex flex-col gap-7">
            {groups.map((group, i) => (
              <Reveal key={group.group} delay={i * 70}>
                <div className="border-rule grid gap-x-8 gap-y-3 border-t pt-4 md:grid-cols-[10rem_minmax(0,1fr)]">
                  <p className="label text-platform">{group.group}</p>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="border-rule text-ink-2 border px-2.5 py-1 text-sm"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
        <Container>
          <Reveal>
            <Eyebrow tone="platform">{w.entryEyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-[22ch] text-3xl">{w.entryTitle}</h2>
            <p className="text-ink-2 measure mt-4">{w.entryBody}</p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="mt-9 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {w.scope.map((item) => (
                <li
                  key={item}
                  className="border-rule text-ink-2 flex items-baseline gap-3 border-t py-3 text-sm"
                >
                  <span aria-hidden="true" className="text-platform">
                    →
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160}>
            <p className="label text-muted mt-8">{w.terms}</p>
          </Reveal>
        </Container>
      </section>
    </PathPageLayout>
  );
}
