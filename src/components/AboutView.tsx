import Image from "next/image";
import Link from "next/link";

import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { localizedHref, type Locale } from "@/lib/i18n";
import { proofPointsPl } from "@/lib/pl";
import { aboutPl, aboutWords } from "@/lib/pl-about";
import { about as aboutEn, proofPoints, site } from "@/lib/site";

/** The About page, in either language. */
export function AboutView({ locale }: { locale: Locale }) {
  const pl = locale === "pl";
  const about = pl ? aboutPl : aboutEn;
  const proof = pl ? proofPointsPl : proofPoints;
  const w = aboutWords[locale];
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
              {w.region}
            </p>

            <h1
              className="rise mt-7 max-w-[15ch] text-5xl"
              style={{ "--delay": "90ms" } as React.CSSProperties}
            >
              {about.heroTitle}
            </h1>

            <p
              className="text-ink-2 rise mt-8 max-w-[50ch] text-xl"
              style={{ "--delay": "170ms" } as React.CSSProperties}
            >
              {about.heroLede}
            </p>
          </Container>
        </section>

        {/* ---------- the bio ----------
            The portrait sits where the brand mark used to, so the copy keeps
            its reading measure. The split rule over it is the brand's own
            two colours, the same one the social posts carry. */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <div className="grid gap-[clamp(1.75rem,1rem+3vw,4rem)] lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
              <Reveal>
                <figure className="max-w-[18rem]">
                  <div className="border-rule overflow-hidden border">
                    <div aria-hidden="true" className="flex h-1.5">
                      <span className="bg-grow flex-1" />
                      <span className="bg-platform flex-1" />
                    </div>
                    <Image
                      src={about.portrait.src}
                      width={about.portrait.width}
                      height={about.portrait.height}
                      alt={about.portrait.alt}
                      sizes="(min-width: 1024px) 18rem, (min-width: 640px) 18rem, 80vw"
                      priority
                      className="block h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-5">
                    <p className="font-display text-ink text-2xl leading-tight font-semibold">
                      {about.portrait.greeting}
                    </p>
                    <p className="text-ink-2 mt-1 text-lg leading-snug">
                      {pl ? (
                        <TaglineWithSmirk text={about.portrait.tagline} />
                      ) : (
                        about.portrait.tagline
                      )}
                    </p>
                    <p className="label text-muted mt-3">
                      {about.portrait.role}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={90}>
                <Eyebrow tone="grow">{w.hiring}</Eyebrow>
                <div className="mt-5 flex flex-col gap-5">
                  {about.story.map((para) => (
                    <p
                      key={para.slice(0, 24)}
                      className="text-ink-2 max-w-[62ch] text-lg leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* ---------- highlights ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <div className="grid gap-[clamp(1.5rem,1rem+3vw,4rem)] lg:grid-cols-[14rem_minmax(0,1fr)]">
              <Reveal>
                <Eyebrow tone="platform">{w.unusual}</Eyebrow>
              </Reveal>

              <Reveal delay={90}>
                <ul className="border-ink border-t-2 pt-4">
                  {about.highlights.map((item) => (
                    <li
                      key={item}
                      className="border-rule text-ink-2 grid grid-cols-[1.5rem_minmax(0,1fr)] gap-3 border-b py-3.5"
                    >
                      <span aria-hidden="true" className="text-platform">
                        →
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <h2 className="text-xl">{about.verify.title}</h2>
                  <p className="text-ink-2 measure mt-2">{about.verify.body}</p>
                  <p className="mt-4">
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(about.verify.subject)}`}
                      className="text-platform hover:text-ink text-sm font-semibold underline decoration-1 underline-offset-4 transition-colors duration-200"
                    >
                      {about.verify.cta}: {site.email}
                    </a>
                  </p>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* ---------- the signature project ---------- */}
        <section className="canvas py-[clamp(3rem,2rem+4vw,5.5rem)]">
          <Container>
            <Reveal>
              <p className="label text-white/70">{about.signature.eyebrow}</p>
              <h2 className="mt-4 max-w-[18ch] text-4xl text-white">
                {about.signature.title}
              </h2>
              <div className="mt-7 flex flex-col gap-4">
                {about.signature.body.map((para) => (
                  <p
                    key={para.slice(0, 24)}
                    className="max-w-[58ch] text-lg leading-relaxed text-white/80"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>

        {/* ---------- proof ---------- */}
        <section className="py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {proof.map((point, i) => (
                <Reveal key={point.figure} delay={i * 80}>
                  <p className="font-display text-ink text-4xl leading-none font-semibold tracking-tight">
                    {point.figure}
                  </p>
                  <p className="text-muted mt-3 max-w-[24ch] text-sm">
                    {point.note}
                  </p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ---------- principles ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow>{w.howEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[20ch] text-3xl">{w.howTitle}</h2>
            </Reveal>

            <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {about.principles.map((principle, i) => (
                <Reveal key={principle.title} delay={i * 80}>
                  <div className="border-ink flex h-full flex-col gap-3 border-t-2 pt-4">
                    <span className="label tnum text-grow">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl">{principle.title}</h3>
                    <p className="text-muted max-w-[44ch] text-sm leading-relaxed">
                      {principle.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ---------- limits ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+3vw,4.5rem)]">
          <Container>
            <div className="grid gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-2">
              <Reveal>
                <Eyebrow tone="platform">{w.limitsEyebrow}</Eyebrow>
                <h2 className="mt-3 max-w-[18ch] text-3xl">{w.limitsTitle}</h2>
                <p className="text-ink-2 mt-5 max-w-[42ch]">{w.limitsBody}</p>
              </Reveal>

              <Reveal delay={120}>
                <ul className="border-rule-strong border-t-2 pt-4">
                  {about.limits.map((limit) => (
                    <li
                      key={limit}
                      className="border-rule text-ink-2 grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3 border-b py-3 text-sm"
                    >
                      <span aria-hidden="true" className="text-muted">
                        -
                      </span>
                      <span>{limit}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* ---------- closing ---------- */}
        <section className="border-rule border-t py-[clamp(2.75rem,2rem+4vw,5rem)]">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div>
                  <h2 className="max-w-[18ch] text-3xl">{w.closingTitle}</h2>
                  <p className="text-muted mt-4 max-w-[46ch] text-sm">
                    {w.closingBody}
                  </p>
                </div>
                <Link
                  href={localizedHref("/contact", locale)}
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

/** The last word and the smirk stay on one line, so the face never wraps alone. */
function TaglineWithSmirk({ text }: { text: string }) {
  const cut = text.lastIndexOf(" ") + 1;
  return (
    <>
      {text.slice(0, cut)}
      <span className="whitespace-nowrap">
        {text.slice(cut)}
        <SideEyeSmirk />
      </span>
    </>
  );
}

/**
 * A small side-eye smirk drawn in the site's coral, after the Polish
 * tagline. Drawn rather than a system emoji so it looks the same on every
 * phone, and hidden from screen readers, which would otherwise announce it.
 */
function SideEyeSmirk() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className="text-grow ml-2 inline-block h-[1.3em] w-[1.3em] align-[-0.3em]"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="16" cy="16" r="13" />
      <path d="M8.5 11.5h5M18 11.5h5" />
      <circle cx="12.4" cy="13.6" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="21.9" cy="13.6" r="1.3" fill="currentColor" stroke="none" />
      <path d="M11 21q5 1.5 10-2" />
    </svg>
  );
}
