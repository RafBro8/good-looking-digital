import Link from "next/link";
import { Fragment } from "react";

import { Container, Eyebrow, Section } from "@/components/ui";
import { quoteHref } from "@/lib/quote";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { localizedHref, type Locale } from "@/lib/i18n";
import {
  beforeAfterPl,
  readyMadePl,
  workGroupsPl,
  workMetaPl,
  workWords,
} from "@/lib/pl-work";
import type { WorkGroup, WorkProject } from "@/lib/work";
import type { BeforeAfterHalf } from "@/lib/work";
import {
  beforeAfter,
  caseStudyHref,
  readyMade,
  workGroups,
  workMeta,
} from "@/lib/work";

/**
 * The words for each language. Numbers and addresses are the same in both,
 * so the counts below are worked out once from the English groups.
 */
const copyFor = (locale: Locale) =>
  locale === "pl"
    ? {
        meta: workMetaPl,
        groups: workGroupsPl,
        ba: beforeAfterPl,
        ready: readyMadePl,
        w: workWords.pl,
      }
    : {
        meta: workMeta,
        groups: workGroups,
        ba: beforeAfter,
        ready: readyMade,
        w: workWords.en,
      };

/**
 * Brightwell sits in the local-business group, after the first BRIGHTWELL_AT
 * projects (the two newest ready-made sites), and counts as one project.
 */
const BRIGHTWELL_AT = 2;
const leadCount = (group: WorkGroup) => (group.id === "grow" ? 1 : 0);

const projectCount = workGroups.reduce(
  (n, g) => n + leadCount(g) + g.projects.length,
  0,
);
const saleCount = workGroups
  .flatMap((g) => g.projects)
  .filter((p) => p.forSale).length;

/**
 * The index each group starts counting from, so the numbering runs on from 01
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
 * A card grid would make a dozen projects read as a dozen equivalent tiles, which is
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
  locale,
}: {
  project: WorkProject;
  index: number;
  tone: "grow" | "platform";
  locale: Locale;
}) {
  const isGrow = tone === "grow";
  const study = caseStudyHref(project);
  const w = workWords[locale];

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
                aria-label={`${project.name}, ${project.kind}. ${w.opens(project.host)}`}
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
                {w.availableToBuy}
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
                href={localizedHref(study, locale)}
                /* The negative margin pays back the padding, so the hit area
                   grows to roughly 36px without moving anything. It matters
                   more here than on an ordinary link: this one sits on top of
                   a tap target the size of the whole row, so a near miss does
                   not do nothing, it opens somebody else's website. The 8px
                   stays inside the row's 12px gap, so a wrapped line cannot
                   overlap the chips above it. */
                className="text-ink-2 hover:text-ink relative z-10 -my-2 py-2 text-sm font-semibold underline decoration-1 underline-offset-4 transition-colors duration-200"
              >
                {w.readStudy}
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
  locale,
}: {
  half: BeforeAfterHalf;
  tone: "before" | "after";
  locale: Locale;
}) {
  const isAfter = tone === "after";
  const w = workWords[locale];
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
          aria-label={w.openSite(half.label, half.host)}
          className={`hover:text-ink text-sm font-semibold underline decoration-1 underline-offset-4 transition-colors duration-200 ${
            isAfter ? "text-grow" : "text-ink-2"
          }`}
        >
          {w.open} {half.host}{" "}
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
function BeforeAfterCard({ index, locale }: { index: number; locale: Locale }) {
  const { ba, w } = copyFor(locale);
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
            <BeforeAfterSide half={ba.before} tone="before" locale={locale} />
            <BeforeAfterSide half={ba.after} tone="after" locale={locale} />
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
              <span className="sr-only">{w.newTab}</span>
            </a>
          </div>

          <p className="text-ink-2 measure mt-6 text-sm">
            {ba.hint}{" "}
            <Link
              href={localizedHref(
                quoteHref("Website design and build"),
                locale,
              )}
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
 * Sits immediately after the local-business group, while the four badged rows
 * are still on screen, rather than at the foot of the page where it would be
 * answering a question the reader has already given up on.
 */
function ReadyMadeOffer({ locale }: { locale: Locale }) {
  const readyMade = copyFor(locale).ready;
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
                href={localizedHref(
                  quoteHref("Website design and build"),
                  locale,
                )}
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

function WorkSection({
  group,
  start,
  locale,
}: {
  group: WorkGroup;
  start: number;
  locale: Locale;
}) {
  return (
    <Section divided>
      <Container>
        <Reveal>
          <Eyebrow tone={group.id}>{group.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-[20ch] text-3xl">{group.title}</h2>
          <p className="text-ink-2 measure mt-5">{group.lede}</p>
        </Reveal>

        <div className="mt-[clamp(2rem,1.25rem+2.5vw,3.25rem)]">
          {group.projects.map((project, i) => {
            const before = leadCount(group) && i >= BRIGHTWELL_AT ? 1 : 0;
            return (
              <Fragment key={project.id}>
                {leadCount(group) && i === BRIGHTWELL_AT ? (
                  <Reveal delay={i * 40}>
                    <BeforeAfterCard index={start + i} locale={locale} />
                  </Reveal>
                ) : null}
                <Reveal delay={(i + before) * 40}>
                  <WorkRow
                    project={project}
                    index={start + before + i}
                    tone={group.id}
                    locale={locale}
                  />
                </Reveal>
              </Fragment>
            );
          })}
          <hr className="border-rule border-0 border-t" />
        </div>
      </Container>
    </Section>
  );
}

/** The showcase, in either language. */
export function WorkView({ locale }: { locale: Locale }) {
  const { meta: workMeta, groups, w } = copyFor(locale);
  return (
    <>
      <SiteHeader locale={locale} />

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
                  <dt className="label text-muted">{w.projects}</dt>
                  <dd className="font-display mt-1 text-3xl tabular-nums">
                    {projectCount}
                  </dd>
                </div>
                <div>
                  <dt className="label text-grow">{w.forSale}</dt>
                  <dd className="font-display text-grow mt-1 text-3xl tabular-nums">
                    {saleCount}
                  </dd>
                </div>
                {/* The joke carries the argument: a portfolio of pictures is
                    asking to be believed, a portfolio of links is not. */}
                <div>
                  <dt className="label text-muted">{w.screenshots}</dt>
                  <dd className="font-display mt-1 text-3xl tabular-nums">0</dd>
                </div>
              </dl>
            </Reveal>
          </Container>
        </section>

        {groups.map((group, i) => (
          <Fragment key={group.id}>
            <WorkSection group={group} start={groupStarts[i]} locale={locale} />
            {group.id === "grow" ? <ReadyMadeOffer locale={locale} /> : null}
          </Fragment>
        ))}

        {/* ---------- close ---------- */}
        <Section divided>
          <Container>
            <Reveal>
              <h2 className="max-w-[20ch] text-3xl">{w.closeTitle}</h2>
              <p className="text-ink-2 measure mt-5">{w.closeBody}</p>
              <p className="mt-7">
                <Link
                  href={localizedHref("/contact", locale)}
                  className="bg-ink text-paper hover:bg-ink-2 inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-200"
                >
                  {w.bookCall}
                </Link>
              </p>
            </Reveal>
          </Container>
        </Section>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
