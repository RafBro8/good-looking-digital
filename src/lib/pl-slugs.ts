/**
 * The Polish addresses of the service and town pages, keyed by the English
 * slug. Polish words in the URL, because that is what a Polish speaker types
 * and what Google shows them: /pl/uslugi/projektowanie-stron rather than
 * /pl/services/website-design.
 *
 * Only slugs live here, never page copy. i18n.ts builds its map of Polish
 * pages from this file, and the language switch ships i18n.ts to the browser,
 * so anything heavier here would land in every visitor's download.
 *
 * pl-services.ts and pl-towns.ts check at build time that every English page
 * has an entry, so a new service or town cannot go live without its Polish
 * address.
 */

export const servicePlSlugs: Readonly<Record<string, string>> = {
  "website-design": "projektowanie-stron",
  "logo-design": "logo-i-identyfikacja",
  "lead-capture": "pozyskiwanie-zapytan",
  "google-business-profile": "profile-firmy",
  "qr-signage": "kody-qr",
  "hosting-and-care": "hosting-i-opieka",
  "custom-software": "oprogramowanie-na-zamowienie",
  "automation-and-integrations": "automatyzacja-i-integracje",
  "data-health-check": "kontrola-danych",
  "playwright-testing": "testy-playwright",
};

export const townPlSlugs: Readonly<Record<string, string>> = {
  "web-design-mokena": "strony-internetowe-mokena",
  "web-design-new-lenox": "strony-internetowe-new-lenox",
  "web-design-frankfort": "strony-internetowe-frankfort",
  "web-design-orland-park": "strony-internetowe-orland-park",
  "web-design-tinley-park": "strony-internetowe-tinley-park",
  "web-design-lemont": "strony-internetowe-lemont",
  "web-design-homer-glen": "strony-internetowe-homer-glen",
};

/** Where the Polish service pages live. */
export const PL_SERVICES_BASE = "/pl/uslugi";
