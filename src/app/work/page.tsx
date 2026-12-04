import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";

import { Container, Eyebrow, Section } from "@/components/ui";
import { quoteHref } from "@/lib/quote";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { WorkGroup, WorkProject } from "@/lib/work";
import type { BeforeAfterHalf } from "@/lib/work";
import {
  beforeAfter,
  caseStudyHref,
  readyMade,
  workGroups,
  workMeta,
} from "@/lib/work";

export const metadata: Metadata = {
  title: workMeta.metaTitle,
  description: workMeta.metaDescription,
  alternates: { canonical: "/work" },
};

/** Brightwell leads the local-business group and counts as one project. */
const leadCount = (group: WorkGroup) => (group.id === "grow" ? 1 : 0);

const projectCount = workGroups.reduce(
  (n, g) => n + leadCount(g) + g.projects.length,
  0,
);
const saleCount = workGroups
  .flatMap((g) => g.projects)
  .filter((p) => p.forSale).length;

/**
 * The index each group starts counting from, so the numbering runs 01 to 11
 * across both groups rather than restarting. Worked out once at module scope:
 * accumulating it during render mutates a variable the renderer may replay.
 */
const groupStarts = workGroups.reduce<number[]>((acc, group, i) => {
  const prev = workGroups[i - 1];
  acc.push(i === 0 ? 1 : acc[i - 1] + leadCount(prev) + prev.projects.length);
  return acc;
}, []);

/**
 * One project, as a full-width row rather than a card.
 *
 * A card grid would make eleven projects read as eleven equivalent tiles, which is
 * exactly the undifferentiated wall we are trying not to build. A row gives the
 * hook enough width to land as a sentence, and the hairline between rows does
 * the work a border would otherwise do on every side.
 *
 * The row used to be one anchor wrapping everything. It is not any more,
 * because a case study link cannot live inside another link: nested anchors
 * are invalid and the parser silently un-nests them. Instead the project name
 * is the link and stretches itself over the whole row with an absolutely
 * positioned ::after, so a click anywhere still opens the live site while the
 * case study link stays a real, separate link above it.
 */
function WorkRow({
  project,
  index,
  tone,
}: {
  project: WorkProject;
  index: number;
  tone: "grow" | "platform";
}) {
  const isGrow = tone === "grow";
  const study = caseStudyHref(project);

  return (
    <div
      /* A touch screen reports (hover: none), so the hover tint that tells a
         mouse user the whole row is clickable never fires on a phone and the
         row reads as plain text. :active is the touch equivalent, but it has
         to be read off the link rather than this div, because a plain div is
         not pressable and iOS will not apply :active to one. */
      className={`group border-rule relative border-t py-[clamp(1.75rem,1rem+2.5vw,3rem)] transition-colors duration-200 ${
        isGrow
          ? "hover:bg-grow-soft has-[a:active]:bg-grow-soft"
          : "hover:bg-platform-soft has-[a:active]:bg-platform-soft"
      }`}
    >
      <div className="flex flex-col gap-x-[clamp(1.5rem,1rem+3vw,4rem)] gap-y-5 md:flex-row">
        {/* index + category rail */}
        <div className="flex shrink-0 items-baseline gap-4 md:w-[9rem] md:flex-col md:items-start md:gap-2">
          <span
            className={`font-display text-2xl leading-none tabular-nums ${
              isGrow ? "text-grow" : "text-platform"
            }`}
            aria-hidden="true"
          >
            {String(index).padStart(2, "0")}
          </span>
          <span className="label text-muted">{project.kind}</span>
        </div>

        {/* the substance */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-2xl">
              <a
                href={project.url}
                target="_blank"
                rel="noopener"
                /* Without this, the stretched link's accessible name would be
                   just the project name, which says nothing about where it
                   goes or that it leaves the site. The prose underneath is
                   still read normally in browse mode. */
                aria-label={`${project.name}, ${project.kind}. Opens ${project.host} in a new tab.`}
                className="after:absolute after:inset-0 after:content-['']"
              >
                {project.name}
              </a>
            </h3>
            {project.forSale ? (
              <span
                className={`label border px-2 py-1 ${
                  isGrow
                    ? "border-grow text-grow"
                    : "border-platform text-platform"
                }`}
              >
                Available to buy
              </span>
            ) : null}
          </div>

          <p className="font-display mt-3 max-w-[30ch] text-xl leading-snug sm:text-2xl">
            {project.hook}
          </p>

          <p className="text-ink-2 measure mt-4">{project.blurb}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ul className="flex flex-wrap gap-x-2 gap-y-2">
              {project.built.map((item) => (
                <li
                  key={item}
                  className="border-rule text-muted border px-2 py-1 text-xs"
                >
                  {item}
                </li>
              ))}
            </ul>

            <span
              className={`text-sm font-semibold transition-colors duration-200 ${
                isGrow
                  ? "text-grow group-hover:text-ink"
                  : "text-platform group-hover:text-ink"
              }`}
            >
              {project.host}{" "}
              <span aria-hidden="true" className="inline-block">
                &rarr;
              </span>
            </span>

            {/* Sits above the stretched ::after, so clicking it reaches the
                case study rather than the live site behind it. Only the two
                projects that have one get a link; the rest keep the single
                destination they always had. */}
            {study ? (
              <Link
                href={study}
                /* The negative margin pays back the padding, so the hit area
                   grows to roughly 36px without moving anything. It matters
                   more here than on an ordinary link: this one sits on top of
                   a tap target the size of the whole row, so a near miss does
                   not do nothing, it opens somebody else's website. The 8px
                   stays inside the row's 12px gap, so a wrapped line cannot
                   overlap the chips above it. */
                className="text-ink-2 hover:text-ink relative z-10 -my-2 py-2 text-sm font-semibold underline decoration-1 underline-offset-4 transition-colors duration-200"
              >
                Read the case study
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

/** One half of the Brightwell card: what you will see, then the numbers. */
function BeforeAfterSide({
  half,
  tone,
}: {
  half: BeforeAfterHalf;
  tone: "before" | "after";
}) {
  const isAfter = tone === "after";
  return (
    <div
      className={`flex flex-col p-[clamp(1.25rem,1rem+1.5vw,2rem)] ${
        isAfter ? "bg-grow-soft" : "bg-surface"
      }`}
    >
      <p className={`label ${isAfter ? "text-grow" : "text-muted"}`}>
        {half.label}
      </p>
      <p className="text-ink-2 mt-3 text-sm">{half.see}</p>

      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
        {half.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-muted text-xs">{fact.label}</dt>
            <dd
              className={`font-display mt-1 text-xl leading-tight tabular-nums ${
                isAfter ? "text-grow" : "text-ink-2"
              }`}
            >
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* mt-auto keeps both Open links on one line when one side's
          sentence runs longer than the other's. */}
      <p className="mt-auto pt-7">
        <a
          href={half.url}
          target="_blank"
          rel="noopener"
          aria-label={`Open the ${half.label.toLowerCase()} site, ${half.host}, in a new tab`}
          className={`hover:text-ink text-sm font-semibold underline decoration-1 underline-offset-4 transition-colors duration-200 ${
            isAfter ? "text-grow" : "text-ink-2"
          }`}
        >
          Open {half.host}{" "}
          <span aria-hidden="true" className="inline-block">
            &rarr;
          </span>
        </a>
      </p>
    </div>
  );
}

/**
 * Brightwell, as one wide card rather than a row.
 *
 * It is the only entry with two addresses and the only one with numbers, so
 * the row's single stretched link does not fit it. Each half carries its own
 * link, and the main button goes to the comparison page, which is where the
 * two are best seen together.
 */
function BeforeAfterCard({ index }: { index: number }) {
  const ba = beforeAfter;
  return (
    <div className="border-rule border-t py-[clamp(1.75rem,1rem+2.5vw,3rem)]">
      <div className="flex flex-col gap-x-[clamp(1.5rem,1rem+3vw,4rem)] gap-y-5 md:flex-row">
        <div className="flex shrink-0 items-baseline gap-4 md:w-[9rem] md:flex-col md:items-start md:gap-2">
          <span
            className="font-display text-grow text-2xl leading-none tabular-nums"
            aria-hidden="true"
          >
            {String(index).padStart(2, "0")}
          </span>
          <span className="label text-muted">{ba.kind}</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-2xl">{ba.name}</h3>
            <span className="label border-grow text-grow border px-2 py-1">
              {ba.badge}
            </span>
          </div>

          <p className="font-display mt-3 max-w-[30ch] text-xl leading-snug sm:text-2xl">
            {ba.hook}
          </p>
          <p className="text-ink-2 measure mt-4">{ba.blurb}</p>

          <div className="border-rule mt-7 grid border sm:grid-cols-2">
            <BeforeAfterSide half={ba.before} tone="before" />
            <BeforeAfterSide half={ba.after} tone="after" />
          </div>
          <p className="text-muted mt-3 text-xs">{ba.measured}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={ba.compareUrl}
              target="_blank"
              rel="noopener"
              className="bg-grow text-grow-ink inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-tight transition-opacity duration-200 hover:opacity-90"
            >
              {ba.compareCta} <span aria-hidden="true">&rarr;</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <p className="text-ink-2 measure mt-6 text-sm">
            {ba.hint}{" "}
            <Link
              href={quoteHref("Website design and build")}
              className="text-ink font-semibold underline decoration-1 underline-offset-4"
            >
              {ba.hintCta}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * The offer behind the "Available to buy" badges.
 *
 * Sits immediately after the local-business group, while the three badged rows
 * are still on screen, rather than at the foot of the page where it would be
 * answering a question the reader has already given up on.
 */
function ReadyMadeOffer() {
  return (
    <Section divided className="bg-grow-soft">
      <Container>
        <Reveal>
          <Eyebrow tone="grow">{readyMade.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-[20ch] text-3xl">{readyMade.title}</h2>
          <p className="text-ink-2 measure mt-5">{readyMade.lede}</p>

          <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="font-display text-grow text-4xl tracking-tight">
              {readyMade.priceHeading}
            </span>
            <span className="text-ink-2 max-w-[34ch] text-sm">
              {readyMade.priceNote}
            </span>
          </p>
        </Reveal>

        <dl className="mt-[clamp(2rem,1.25rem+2.5vw,3rem)] grid gap-x-[clamp(1.5rem,1rem+2vw,3rem)] gap-y-7 sm:grid-cols-2">
          {readyMade.includes.map((item, i) => (
            <Reveal key={item.title} delay={i * 40}>
              <dt className="flex items-baseline gap-3 text-lg">
                <span aria-hidden="true" className="text-grow">
                  &#10003;
                </span>
                {item.title}
              </dt>
              <dd className="text-ink-2 mt-2 pl-7 text-sm">{item.body}</dd>
            </Reveal>
          ))}
        </dl>

        <Reveal>
          <div className="border-rule mt-[clamp(2rem,1.25rem+2vw,2.75rem)] border-t pt-7">
            <h3 className="text-lg">{readyMade.excludes.title}</h3>
            <p className="text-ink-2 measure mt-2 text-sm">
              {readyMade.excludes.body}
            </p>
            <p className="text-muted measure mt-4 text-sm">
              {readyMade.careNote}
            </p>
            <p className="mt-7">
              <Link
                href={quoteHref("Website design and build")}
                className="bg-grow text-grow-ink inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-tight transition-opacity duration-200 hover:opacity-90"
              >
                {readyMade.cta} →
              </Link>
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function WorkSection({ group, start }: { group: WorkGroup; start: number }) {
  return (
    <Section divided>
      <Container>
        <Reveal>
          <Eyebrow tone={group.id}>{group.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-[20ch] text-3xl">{group.title}</h2>
          <p className="text-ink-2 measure mt-5">{group.lede}</p>
        </Reveal>

        <div className="mt-[clamp(2rem,1.25rem+2.5vw,3.25rem)]">
          {leadCount(group) ? (
            <Reveal>
              <BeforeAfterCard index={start} />
            </Reveal>
          ) : null}
          {group.projects.map((project, i) => (
            <Reveal key={project.id} delay={(i + leadCount(group)) * 40}>
              <WorkRow
                project={project}
                index={start + leadCount(group) + i}
                tone={group.id}
              />
            </Reveal>
          ))}
          <hr className="border-rule border-0 border-t" />
        </div>
      </Container>
    </Section>
  );
}

export default function WorkPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* ---------- hero ---------- */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(1.5rem,1rem+2vw,2.5rem)]">
          <Container>
            <Reveal>
              <Eyebrow>{workMeta.eyebrow}</Eyebrow>
              <h1 className="mt-3 max-w-[16ch] text-4xl">{workMeta.title}</h1>
              <p className="text-ink-2 measure mt-6 text-lg">{workMeta.lede}</p>

              <dl className="mt-9 flex flex-wrap gap-x-[clamp(2rem,1rem+4vw,4.5rem)] gap-y-5">
                <div>
                  <dt className="label text-muted">Projects</dt>
                  <dd className="font-display mt-1 text-3xl tabular-nums">
                    {projectCount}
                  </dd>
                </div>
                <div>
                  <dt className="label text-grow">For sale today</dt>
                  <dd className="font-display text-grow mt-1 text-3xl tabular-nums">
                    {saleCount}
                  </dd>
                </div>
                {/* The joke carries the argument: a portfolio of pictures is
                    asking to be believed, a portfolio of links is not. */}
                <div>
                  <dt className="label text-muted">Screenshots</dt>
                  <dd className="font-display mt-1 text-3xl tabular-nums">0</dd>
                </div>
              </dl>
            </Reveal>
          </Container>
        </section>

        {workGroups.map((group, i) => (
          <Fragment key={group.id}>
            <WorkSection group={group} start={groupStarts[i]} />
            {group.id === "grow" ? <ReadyMadeOffer /> : null}
          </Fragment>
        ))}

        {/* ---------- close ---------- */}
        <Section divided>
          <Container>
            <Reveal>
              <h2 className="max-w-[20ch] text-3xl">
                Every one of those opened in a new tab, which is the point.
              </h2>
              <p className="text-ink-2 measure mt-5">
                A portfolio of screenshots asks you to take somebody&rsquo;s
                word for it. These are live, so you can click the buttons, break
                something, and see what happens. If one of them is close to what
                you need, the next step is a twenty-minute call.
              </p>
              <p className="mt-7">
                <Link
                  href="/contact"
                  className="bg-ink text-paper hover:bg-ink-2 inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-200"
                >
                  Book a call
                </Link>
              </p>
            </Reveal>
          </Container>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
