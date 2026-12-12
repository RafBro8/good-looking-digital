/**
 * English and Polish.
 *
 * English is the site and stays at the root. Polish lives under /pl, page by
 * page, as each one is translated. The map below is the only list of which
 * pages have a Polish twin: the header switch, every in-site link on a Polish
 * page, the hreflang tags and the sitemap all read it, so a page joins the
 * Polish site in one place and every link to it upgrades on its own.
 *
 * Until a page is listed, a Polish page links to the English one. That is a
 * visible step down for a Polish reader, and it is still better than a link
 * to a page that does not exist.
 *
 * Deliberately not built on route groups with a root layout per language,
 * which is what would give the Polish pages `<html lang="pl">` from the
 * server. That needs every existing route moved into a group and the 404
 * page rebuilt on an experimental flag (global-not-found), and the site is
 * static and simple enough not to want either. Polish pages wrap their
 * content in an element with lang="pl" instead, which is what a screen reader
 * reads, and the boot script in the root layout sets the attribute on <html>
 * before first paint. Google takes the language from the content and from the
 * hreflang tags, and ignores the attribute either way.
 *
 * No cookie, because the privacy notice promises none: the visitor's choice is
 * kept in localStorage, like the theme, and is never sent to us.
 */

export type Locale = "en" | "pl";

/** localStorage key for the language a visitor chose with the switch. */
export const LANG_STORAGE_KEY = "gld-lang";

/** English path -> Polish path, for every page that has been translated. */
export const polishPaths: Readonly<Record<string, string>> = {
  "/": "/pl",
};

const englishPaths: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(polishPaths).map(([en, pl]) => [pl, en]),
);

/** The Polish twin of an English path, if it has one. */
export function polishPathFor(englishPath: string): string | undefined {
  return polishPaths[englishPath];
}

/** The English twin of a Polish path, if it is one. */
export function englishPathFor(polishPath: string): string | undefined {
  return englishPaths[polishPath];
}

/**
 * Where an in-site link should point on a page in this language. Fragments
 * survive the trip: `/grow#lead-capture` becomes the Polish page with the
 * same fragment once /grow has a twin, and stays English until then.
 */
export function localizedHref(href: string, locale: Locale): string {
  if (locale === "en") return href;
  const [path, fragment] = href.split("#");
  const polish = polishPathFor(path);
  if (!polish) return href;
  return fragment ? `${polish}#${fragment}` : polish;
}

/**
 * The hreflang set for a translated page, in the shape Next's metadata takes.
 * x-default is the English page: it is what a visitor whose language we do
 * not serve should get.
 */
export function languageAlternates(englishPath: string) {
  const polish = polishPathFor(englishPath);
  if (!polish) return undefined;
  return { en: englishPath, pl: polish, "x-default": englishPath };
}
