/**
 * Where a visitor came from, when one of our own sites says so in its link
 * (?from=goodtoload or ?from=goodtofind). Remembered for the browser tab, so an enquiry still
 * says where it began after the visitor has read a page or two first: the
 * GoodToLoad "How it works" link lands on the service page, not the form.
 *
 * sessionStorage rather than a cookie: it is never sent to us with a request,
 * it holds one word, and it is gone when the tab closes. It reaches us only
 * inside an enquiry the visitor chooses to send. The privacy page says so.
 */

/** Our other sites whose links say where a visitor came from. */
export const LINKED_FROM = ["goodtoload", "goodtofind"] as const;

const KEY = "gld-from";

const known = (value: string | null): string | null =>
  value && (LINKED_FROM as readonly string[]).includes(value) ? value : null;

/** Called on every page: keeps a known ?from= for the rest of the visit. */
export function rememberArrival(search: string): void {
  const from = known(new URLSearchParams(search).get("from"));
  if (!from) return;
  try {
    sessionStorage.setItem(KEY, from);
  } catch {
    // Storage blocked (private mode, strict settings): the link on this page
    // still counts, only the memory of it is lost.
  }
}

/** Where this visit came from, if one of our sites said so. */
export function arrivedFrom(search: string): string | null {
  const fromLink = known(new URLSearchParams(search).get("from"));
  if (fromLink) return fromLink;
  try {
    return known(sessionStorage.getItem(KEY));
  } catch {
    return null;
  }
}
