import { paths, serviceAnchor, type PathId } from "@/lib/site";

/**
 * How the site talks about price, in one place.
 *
 * Changed 28 Nov 2026: published price bands were scaring off the small jobs
 * (a one-page site is not a "from $3,500" job) and meant people decided
 * without ever talking to us. Prices now come as a fixed quote for the actual
 * job, fast and with no obligation, so the transparency promise holds: a clear
 * number, in writing, before any work starts. No exceptions: the Platform
 * assessment kept a published fee for a day and looked odd as the only number
 * on the site, so it went too.
 */

/** What a row with `includedWith` says in place of a quote link. */
export const INCLUDED_LABEL = "Included with a website";

/** Says out loud that small jobs are welcome. */
export const SMALL_JOBS =
  "From a simple one-page site to a full platform, every quote is sized to the job.";

/** The promise that replaces the price list. */
export const QUOTE_PROMISE =
  "Tell us what you need. You will get a fixed quote within one business day, with no obligation.";

/** The three reassurances, short enough for a label row. */
export const QUOTE_TERMS = [
  "Fixed price",
  "Within one business day",
  "No obligation",
] as const;

/** The form section on the contact page; quote links land on it. */
export const QUOTE_ANCHOR = "quote";

/**
 * A link to the quote form, with the service filled in when one is given, so
 * the enquiry arrives already saying what it is about.
 */
export function quoteHref(serviceName?: string): string {
  return serviceName
    ? `/contact?service=${serviceAnchor(serviceName)}#${QUOTE_ANCHOR}`
    : `/contact#${QUOTE_ANCHOR}`;
}

/** The service a quote link names, read back on the contact page. */
export function quoteTarget(
  anchor: string | null,
): { name: string; path: PathId } | null {
  if (!anchor) return null;
  for (const path of paths) {
    for (const service of path.services) {
      if (serviceAnchor(service.name) === anchor)
        return { name: service.includedWith ?? service.name, path: path.id };
    }
  }
  return null;
}
