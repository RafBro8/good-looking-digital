import type { Locale } from "@/lib/i18n";
import { audienceOf, type WorkProject } from "@/lib/work";

/**
 * One live project, as a link that opens it in a new tab.
 *
 * Shared by the home page row and the town pages, so a project reads the same
 * wherever it appears. Deliberately no thumbnail: the showcase argues that a
 * portfolio of links asks to be checked while a portfolio of pictures asks to
 * be believed.
 */
export function WorkCard({
  project,
  locale = "en",
}: {
  project: WorkProject;
  /** Only the label changes here; pass a project whose lines are translated. */
  locale?: Locale;
}) {
  const isGrow = audienceOf(project) === "grow";
  const opens =
    locale === "pl"
      ? `Otwiera ${project.host} w nowej karcie.`
      : `Opens ${project.host} in a new tab.`;
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener"
      aria-label={`${project.name}, ${project.kind}. ${opens}`}
      /* Same reason as the rows on /work: a phone never fires hover, so the
         pressed state has to carry the signal. */
      className={`group -m-3 block rounded-sm p-3 transition-colors duration-200 ${
        isGrow
          ? "hover:bg-grow-soft active:bg-grow-soft"
          : "hover:bg-platform-soft active:bg-platform-soft"
      }`}
    >
      <span className={`label block ${isGrow ? "text-grow" : "text-platform"}`}>
        {project.kind}
      </span>
      <span className="font-display mt-2 block text-xl tracking-tight">
        {project.name}
      </span>
      <span className="text-ink-2 mt-2 block max-w-[28ch] text-sm">
        {project.hook}
      </span>
      <span
        className={`group-hover:text-ink mt-3 block text-sm font-semibold transition-colors duration-200 ${
          isGrow ? "text-grow" : "text-platform"
        }`}
      >
        {project.host} <span aria-hidden="true">&rarr;</span>
      </span>
    </a>
  );
}
