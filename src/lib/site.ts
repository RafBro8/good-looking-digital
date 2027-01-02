/**
 * Single source of truth for site-wide content.
 * Copy lives here rather than in components so it can be edited without
 * touching layout code, and so the same service list can feed a page,
 * a sitemap and structured data.
 */

/**
 * Opening hours, in schema.org form for the structured data on every page that
 * describes the business. Must match the Google Business Profile (Mon-Fri 9am-9pm,
 * Sat 10am-5pm, Sunday closed): one consistent source stops AI assistants guessing.
 * Sunday is left out, which is how schema.org says "closed".
 */
export const openingHours = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "21:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Saturday",
    opens: "10:00",
    closes: "17:00",
  },
] as const;

export const site = {
  name: "Good Looking Digital",
  /**
   * The registered entity, approved by Illinois on 23 September 2026 under file
   * number 18726009. Used only where the legal person is being identified - the
   * copyright assertion and the privacy notice - never in page titles, social
   * cards or body copy. We trade as the short name and are incorporated as this
   * one, and conflating them would put "LLC" in every browser tab.
   */
  legalName: "Good Looking Digital LLC",
  tagline: "Looks good. Works even better.",
  description:
    "Websites, branding and marketing for small businesses. Custom applications, portals and automated testing for companies that outgrew their website.",
  url: "https://goodlookingdigital.com",
  email: "hello@goodlookingdigital.com",
  base: "Mokena, Illinois",
  region: "Chicagoland",
  state: "Illinois",
  /** Display form and tel: form. A visible phone number is the trust signal
   *  for a contractor deciding whether to call in the next ten seconds. */
  phone: "708-573-1949",
  phoneHref: "tel:+17085731949",
  /**
   * The number lead alerts are sent from, which is not the business number
   * above and never will be. US A2P messaging has no alphanumeric sender id,
   * so a client's phone shows ten digits they do not recognise. Naming it on
   * the opt-in page lets them save it before the first alert arrives instead
   * of wondering who is texting them about their own enquiry.
   */
  smsFrom: "630-884-5802",
  /**
   * Stated the same way everywhere: local first, because that is where trust
   * comes from - but explicitly unbounded, so a prospect in California or
   * abroad does not read the town names and count themselves out.
   */
  reach: "across Chicagoland, and anywhere else with a browser",
} as const;

/**
 * The profiles the footer links to.
 *
 * Google is the maps place link and deliberately not the g.page review url,
 * which opens the "write a review" form. Asking strangers on your own website
 * to review a business they have not hired is both odd and the sort of
 * solicitation Google filters.
 *
 * GitHub is not here on purpose. The account is a personal one and its commit
 * history is signed with a real name, which is a sharper identity link than
 * anything else on this list.
 */
export const socialLinks = [
  {
    id: "google",
    label: "Google Business Profile",
    href: "https://maps.google.com/?cid=503260421783472507",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/goodlookingdigital",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/goodlookingdigital/",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/goodlookingdigital/",
  },
] as const;

export type SocialId = (typeof socialLinks)[number]["id"];

/** Towns that get their own landing page in Stage 07. */
export const serviceArea = [
  "Mokena",
  "Frankfort",
  "New Lenox",
  "Lemont",
  "Orland Park",
  "Tinley Park",
  "Homer Glen",
  "Lockport",
] as const;

export type PathId = "grow" | "platform";

export interface ServicePath {
  id: PathId;
  /** Mono label above the heading. */
  eyebrow: string;
  title: string;
  blurb: string;
  /**
   * A footerLabel opts the service into the footer, under a shorter name.
   * The footer links to the row itself, so the label and the anchor cannot
   * drift apart - both come from this one list.
   */
  /**
   * Services offered on this path. No prices since 28 Nov 2026 (see quote.ts):
   * each row links to a quote instead. A row with `includedWith` is not
   * quoted on its own; it comes as part of the named row (branding comes with
   * a website build) and says so instead of offering a quote.
   */
  services: { name: string; includedWith?: string; footerLabel?: string }[];
  cta: string;
  href: string;
}

/**
 * The id of a service row, derived from its name so the footer link and the
 * row it points at are generated from the same string. Rename a service and
 * both move together; there is no second list to forget.
 */
export function serviceAnchor(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const paths: ServicePath[] = [
  {
    id: "grow",
    eyebrow: "Path 01 - small business",
    title: "Grow my business",
    blurb:
      "You need customers to find you, trust you, and call you. We build the whole chain, not just the website.",
    services: [
      {
        name: "Website design and build",
        footerLabel: "Websites",
      },
      {
        name: "Logo and brand identity",
        includedWith: "Website design and build",
        footerLabel: "Branding",
      },
      {
        name: "Business listings setup",
        footerLabel: "Business listings",
      },
      {
        name: "Lead capture & follow-up",
        footerLabel: "Lead capture",
      },
      {
        name: "QR codes and landing pages",
        footerLabel: "QR marketing",
      },
      { name: "Hosting and care" },
    ],
    cta: "See what's included",
    href: "/grow",
  },
  {
    id: "platform",
    eyebrow: "Path 02 - platform work",
    title: "Build my platform",
    blurb:
      "Your customers need to log in, do something real, and come back. That is software, and it is built differently.",
    services: [
      {
        name: "Custom applications and portals",
        footerLabel: "Applications",
      },
      {
        name: "Automation & integrations",
        footerLabel: "Automation",
      },
      {
        name: "Data health check",
        footerLabel: "Data health check",
      },
      {
        name: "Playwright test automation",
        footerLabel: "Playwright testing",
      },
      {
        name: "Platform assessment",
        footerLabel: "Assessments",
      },
      { name: "Ongoing engineering" },
    ],
    cta: "Book a technical call",
    href: "/platform",
  },
];

/** Headline numbers. Each has to be defensible if a prospect asks. */
export const proofPoints = [
  // Deliberately first. "1" is the smallest number here and the strongest
  // claim on the page - it is the one an agency structurally cannot match.
  {
    figure: "1",
    note: "Person who answers when you call. Always the same one",
  },
  {
    figure: "20 yrs",
    note: "In technology - the last ten building software, including for a Fortune 5 company",
  },
  {
    figure: "100%",
    note: "Of the steps that make you money, tested automatically",
  },
  { figure: "< 1s", note: "Target load time on every page we build" },
];

export interface Capability {
  name: string;
  description: string;
  path: PathId | "both";
}

export const capabilities: Capability[] = [
  {
    name: "Websites",
    description:
      "Designed and built from scratch. No templates, no page builders, no monthly ransom for editing your own text.",
    path: "grow",
  },
  {
    name: "Brand & identity",
    description:
      "Logo, palette and type that survive being printed on a truck door and shrunk into a profile picture.",
    path: "grow",
  },
  {
    name: "Local presence",
    description:
      "Google, Facebook, Instagram, Yelp and Nextdoor set up to match your website, so people in your service area find you wherever they look.",
    path: "grow",
  },
  {
    name: "Lead capture",
    description:
      "The form, the database behind it, the notification that reaches you in seconds and the confirmation that reaches your customer. Not ad buying - the part that happens after someone is already interested.",
    path: "grow",
  },
  {
    name: "Applications",
    description:
      "Customer portals, staff dashboards, logins, databases and the integrations that connect them to what you already run.",
    path: "platform",
  },
  {
    name: "Test automation",
    description:
      "Playwright test suites over the parts that cost you money when they break. They run automatically on every change, on your application or ours.",
    path: "platform",
  },
  {
    name: "Care & hosting",
    description:
      "Updates, monitoring, backups and a person who answers. Three monthly plans, cancel whenever.",
    path: "both",
  },
];

/**
 * The home page's own words: everything on it that is not a list kept above.
 * Kept here rather than in the page so the English and Polish pages can share
 * one layout, with the Polish set in pl.ts held to this exact shape.
 *
 * The two headings are split around their emphasised words, which the page
 * sets in the brand colour. The arrows on the buttons belong to the layout.
 */
export const home = {
  regionLine: `${site.region} - and anywhere with a browser`,
  heading: { lead: "Looks good. Works", emphasis: "even better", tail: "." },
  intro:
    "Websites and branding for small businesses. Applications, portals and automated testing for companies that outgrew their website.",
  growCta: "Grow my business",
  platformCta: "Build my platform",
  /** The industries and systems we build for, in the moving strip. */
  ticker: [
    "Roofers",
    "Landscapers",
    "Salons",
    "Electricians",
    "Dentists",
    "Trucking companies",
    "Contractors",
    "HVAC",
    "Realtors",
    "Restaurants",
    "Attorneys",
    "Customer portals",
    "Booking systems",
    "Staff dashboards",
  ],
  pathsTitle: "Two kinds of client. One standard of work.",
  pathsLabel: "Choose your side",
  capabilitiesEyebrow: "What we do",
  capabilitiesTitle: "Everything between an idea and a customer calling you",
  proofEyebrow: "Why it keeps working",
  proofTitle: "Every site we ship gets tested like software",
  proofBody: [
    "Most agencies hand over a website and hope. We write automated tests over the parts that lose you money when they break - then run them on every change, so a broken booking form is caught by us rather than reported by your customer.",
    "We do this on applications we did not build, too.",
  ],
  proofLink: "Explore platform work",
  closingTitle: {
    lead: "Tell us what your business needs to",
    emphasis: "do",
    tail: ".",
  },
  closingBody:
    "Describe the work and who you want calling you. You will get a plan and a fixed price within one business day, with no obligation.",
  closingCta: "Start a project",
};

export type HomeCopy = typeof home;

export interface WorkItem {
  title: string;
  tag: string;
  summary: string;
  path: PathId;
}

/**
 * Real projects only. The homepage work section stays hidden until there are
 * two or three of these - one genuine project beside invented ones reads worse
 * than showing none at all.
 */
export const work: WorkItem[] = [
  {
    title: "Front Yard Famous",
    tag: "Small business",
    summary:
      "Booking site and showcase for a yard greeting company. Built to take orders while the owner sleeps.",
    path: "grow",
  },
];

/**
 * The test-run panel.
 *
 * Every spec named here must be one this site genuinely runs. An earlier
 * version listed sign-in, booking and portal-permission specs carried over
 * from a design mockup - none of which exist on a marketing site, on a public
 * repo, on a page whose whole argument is that we test what we ship.
 *
 * These six are real once Stage 06 (lead capture) and Stage 08 (Playwright)
 * land. Until Stage 08 wires this to actual CI output, the counts and timings
 * are placeholders and the panel deliberately claims no build number.
 */
/**
 * The test run shown on the homepage.
 *
 * These are real. Every spec named here lives in e2e/, runs against a
 * production build on every push, and the figures come from an actual CI run
 * across all three engines - not from a mockup. If a spec is renamed or
 * removed, change it here too: a panel describing tests that do not exist is
 * worse than no panel, and this file has been wrong about that once already.
 *
 * Refresh with: gh run download <id>, then read results.json out of any of
 * the downloaded playwright-report directories.
 */
export const testRun = {
  suite: "goodlookingdigital.com",
  browsers: "chromium, firefox, webkit",
  // Slowest of the three engines for each spec, and the slowest engine's total
  // run. Worst case rather than best, because quoting the fastest number would
  // be the same kind of flattery the invented figures were.
  //
  // The three case study specs, the showcase order spec and this total are the
  // slowest of chromium and webkit only: Firefox will not launch on the machine these were measured
  // on (browserType.launch: spawn UNKNOWN), and inventing its number would be
  // exactly the thing this panel exists to avoid. CI runs all three, so
  // refresh them from a run as described above.
  duration: "84s",
  specs: [
    {
      name: "every footer service link resolves to something real",
      ms: "907ms",
    },
    { name: "clicking one service after another moves each time", ms: "1.7s" },
    {
      name: "a footer link from one path reaches the other path's service",
      ms: "1.4s",
    },
    {
      name: "a service with no page of its own still reaches its row",
      ms: "785ms",
    },
    { name: "a linked row is not hidden under the sticky header", ms: "497ms" },
    { name: "arriving cold on a fragment marks the row too", ms: "790ms" },
    { name: "the about page shows who you will be talking to", ms: "2.3s" },
    { name: "the Polish home page is in Polish", ms: "722ms" },
    {
      name: "a first visit is in English, unless the phone is set to Polish",
      ms: "1.6s",
    },
    {
      name: "nobody whose first language is not Polish is sent to Polish",
      ms: "3.9s",
    },
    { name: "the language switch keeps you on the same page", ms: "1.8s" },
    {
      name: "a visitor who chose Polish stays in Polish for the visit",
      ms: "1.9s",
    },
    { name: "closing the tab forgets the language choice", ms: "2.2s" },
    { name: "the Polish page fits a 320px phone too", ms: "564ms" },
    {
      name: "a phone menu that does not fit puts the rest under More",
      ms: "1.0s",
    },
    {
      name: "every service and town page has a Polish twin, and each points at the other",
      ms: "8.7s",
    },
    {
      name: "the switch on a service page goes to the same service in Polish",
      ms: "2.3s",
    },
    { name: "a Polish town page keeps the reader in Polish", ms: "1.0s" },
    { name: "no two Polish town pages say the same thing", ms: "18ms" },
    {
      name: "every single page has a Polish twin that points back",
      ms: "6.2s",
    },
    { name: "every link in the Polish menu stays in Polish", ms: "624ms" },
    {
      name: "the Polish showcase opens the Polish case study, and Polish quote links still name the service",
      ms: "3.2s",
    },
    {
      name: "the Polish quote form answers in Polish, and the enquiry arrives marked Polish",
      ms: "2.1s",
    },
    {
      name: "an address that does not exist gets the English not-found page, Polish ones too",
      ms: "977ms",
    },
    {
      name: "the Polish legal pages say the English is binding, and link to it",
      ms: "1.2s",
    },
    {
      name: "the Polish text alert form records the English wording and the translation shown under it",
      ms: "861ms",
    },
    { name: "the row you clicked is the row that gets marked", ms: "1.4s" },
    { name: "a service row links to the page that describes it", ms: "2.1s" },
    { name: "a row with no page of its own is not a link", ms: "449ms" },
    {
      name: "every social link leaves the site safely and says where it goes",
      ms: "666ms",
    },
    {
      name: "the Google link opens the profile, not the review form",
      ms: "459ms",
    },
    {
      name: "reports ok, and says so in a way a keyword check can read",
      ms: "183ms",
    },
    { name: "says nothing about the infrastructure behind it", ms: "135ms" },
    { name: "is not cached", ms: "20ms" },
    { name: "is kept out of search results", ms: "21ms" },
    {
      name: "robots.txt disallows the pages that are not for searchers",
      ms: "18ms",
    },
    {
      name: "the sitemap lists every public page and no private one",
      ms: "69ms",
    },
    { name: "the private pages also carry noindex", ms: "704ms" },
    { name: "the public pages are left indexable", ms: "365ms" },
    {
      name: "an invalid field is marked, and its message is tied to it",
      ms: "1.5s",
    },
    { name: "optional fields are not marked invalid or required", ms: "1.6s" },
    {
      name: "the required fields say so in the accessibility tree",
      ms: "417ms",
    },
    {
      name: "the privacy policy carries the mandated sentence, character for character",
      ms: "463ms",
    },
    {
      name: "the privacy policy is titled Privacy Policy and names the brand",
      ms: "477ms",
    },
    {
      name: "the terms page meets all four carrier requirements",
      ms: "480ms",
    },
    { name: "the terms page doubles as the opt-in proof", ms: "657ms" },
    {
      name: "neither legal page claims the agreement is the consent",
      ms: "491ms",
    },
    {
      name: "the opt-in page makes clear that consent is not a condition of purchase",
      ms: "594ms",
    },
    { name: "the consent box starts unchecked, every time", ms: "657ms" },
    {
      name: "an unticked box is refused, and nothing is recorded",
      ms: "812ms",
    },
    {
      name: "a ticked box is recorded with the words that were on the screen",
      ms: "1.3s",
    },
    { name: "visitor reaches the quote form", ms: "4.1s" },
    { name: "a bad email address is caught", ms: "1.7s" },
    { name: "the quote form submits", ms: "1.6s" },
    { name: "the lead is stored, not lost", ms: "2.9s" },
    { name: "a lead from the QR page records where it came from", ms: "921ms" },
    {
      name: "how they heard reaches the database, in their own words",
      ms: "1.5s",
    },
    { name: "a note is dropped unless the answer is Other", ms: "81ms" },
    { name: "spam is turned away", ms: "43ms" },
    { name: "a lead is never falsely reported as emailed", ms: "34ms" },
    {
      name: "an enquiry from a GoodToLoad link records where it came from",
      ms: "3.9s",
    },
    {
      name: "a GoodToLoad visitor who reads the service page first is still counted",
      ms: "2.8s",
    },
    {
      name: "a GoodToLoad signup is kept once, and only from goodtoload.com",
      ms: "208ms",
    },
    {
      name: "an unanswered lead past the threshold is picked up by the sweep",
      ms: "72ms",
    },
    { name: "a lead inside the threshold is left alone", ms: "34ms" },
    { name: "a lead already marked handled is never chased", ms: "23ms" },
    { name: "a lead already reminded is not reminded again", ms: "24ms" },
    { name: "nothing is sent outside the sending window", ms: "22ms" },
    { name: "the sweep refuses a caller without the secret", ms: "22ms" },
    {
      name: "a valid token marks the lead, and a second click is still fine",
      ms: "52ms",
    },
    { name: "a forged or missing token is refused", ms: "46ms" },
    {
      name: "fetching the link does not mark anything - only the button does",
      ms: "772ms",
    },
    { name: "website-design renders and offers a fixed quote", ms: "455ms" },
    { name: "logo-design renders and offers a fixed quote", ms: "700ms" },
    { name: "lead-capture renders and offers a fixed quote", ms: "699ms" },
    {
      name: "google-business-profile renders and offers a fixed quote",
      ms: "680ms",
    },
    { name: "qr-signage renders and offers a fixed quote", ms: "509ms" },
    { name: "hosting-and-care renders and offers a fixed quote", ms: "759ms" },
    { name: "custom-software renders and offers a fixed quote", ms: "531ms" },
    {
      name: "automation-and-integrations renders and offers a fixed quote",
      ms: "695ms",
    },
    {
      name: "data-health-check renders and offers a fixed quote",
      ms: "665ms",
    },
    {
      name: "playwright-testing renders and offers a fixed quote",
      ms: "466ms",
    },
    {
      name: "a page that points to another service reaches a real one",
      ms: "4.2s",
    },
    { name: "every service page is indexable and canonical", ms: "1.3s" },
    {
      name: "a quote link opens the form with the service filled in",
      ms: "599ms",
    },
    {
      name: "branding comes with a website, not as a separate quote",
      ms: "1.6s",
    },
    {
      name: "no page publishes a price",
      ms: "4.5s",
    },
    {
      name: "a slug that does not exist is a 404, not an empty page",
      ms: "283ms",
    },
    {
      name: "each page describes itself to a search engine, and claims nothing extra",
      ms: "2.4s",
    },
    {
      name: "exists, and leads with the objections rather than the feature",
      ms: "570ms",
    },
    { name: "the tool link opens sealmark and cannot reach back", ms: "568ms" },
    { name: "tells you how to install it on every platform", ms: "744ms" },
    { name: "is reachable from the footer of another page", ms: "1.3s" },
    { name: "is indexable and points at its own canonical", ms: "496ms" },
    {
      name: "is in the sitemap, because a page nobody finds is not a link",
      ms: "31ms",
    },
    { name: "it works on a five-year-old phone", ms: "816ms" },
    {
      name: "a first visit is navy even on a light device, and the switch is remembered",
      ms: "1.3s",
    },
    {
      name: "nothing is clipped at 320px, least of all the phone number",
      ms: "1.0s",
    },
    {
      name: "web-design-mokena renders and points at the service pages",
      ms: "725ms",
    },
    {
      name: "web-design-new-lenox renders and points at the service pages",
      ms: "746ms",
    },
    {
      name: "web-design-frankfort renders and points at the service pages",
      ms: "615ms",
    },
    {
      name: "web-design-orland-park renders and points at the service pages",
      ms: "555ms",
    },
    {
      name: "web-design-tinley-park renders and points at the service pages",
      ms: "695ms",
    },
    {
      name: "web-design-lemont renders and points at the service pages",
      ms: "745ms",
    },
    {
      name: "web-design-homer-glen renders and points at the service pages",
      ms: "523ms",
    },
    {
      name: "the dynamic segment does not swallow the rest of the site",
      ms: "1.7s",
    },
    { name: "a town we do not serve is a 404, not an empty page", ms: "374ms" },
    { name: "no two town pages say the same thing", ms: "24ms" },
    { name: "every town names all of its neighbours", ms: "9ms" },
    {
      name: "towns link to each other, and only where there is somewhere to go",
      ms: "689ms",
    },
    {
      name: "a town page says where it works and invents no reviews",
      ms: "1.4s",
    },
    {
      name: "every project link is external, safe, and says it opens a new tab",
      ms: "894ms",
    },
    { name: "no project is listed twice", ms: "6ms" },
    {
      name: "the two newest ready-made sites come first, then Brightwell",
      ms: "710ms",
    },
    { name: "the numbering runs straight through both groups", ms: "553ms" },
    {
      name: "Brightwell shows both halves with their numbers, and is not for sale",
      ms: "666ms",
    },
    {
      name: "the badges match what is actually for sale, and the offer says how to get the price",
      ms: "559ms",
    },
    {
      name: "the home page shows the showcase and links to the rest of it",
      ms: "568ms",
    },
    { name: "only the projects with a case study link to one", ms: "360ms" },
    {
      name: "the whole row is the live link, and the case study link sits above it",
      ms: "3.1s",
    },
    {
      name: "a case study names its project and still sends you to the live site",
      ms: "796ms",
    },
    { name: "both groups render, each with its own heading", ms: "523ms" },
    {
      name: "the old DataGuard case study address moves to GoodToLoad",
      ms: "398ms",
    },
  ],

  /**
   * The five shown before anybody clicks, chosen because a roofer can tell
   * what they mean. The rest are behind a disclosure.
   *
   * The whole list used to be on screen in a 22rem scroll box, which was
   * honest and also meant a thumb swipe down the home page on a phone got
   * caught inside eighty-nine rows of test names. The claim is the count and
   * the names being real, not the reader having to scroll past all of them.
   *
   * check-test-panel.js fails if a name here is not in specs above, so a
   * rename cannot quietly empty this.
   */
  featured: [
    "the quote form submits",
    "the lead is stored, not lost",
    "it works on a five-year-old phone",
    "nothing is clipped at 320px, least of all the phone number",
    "every footer service link resolves to something real",
  ],
} as const;

/**
 * Long-form content for the two path pages.
 *
 * Deliberately excludes ads management, CRM integration, RPA/desktop
 * automation and per-client dashboards - all considered and cut, because a
 * short list delivered well beats a long one that cannot be.
 */
export interface PathPage {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLede: string;
  processTitle: string;
  process: { title: string; body: string }[];
  featureEyebrow: string;
  featureTitle: string;
  featureBody: string;
  featurePoints: string[];
  /**
   * Where the full version of this lives, when the feature has a service page
   * of its own. The block here is a summary; without the link it would be the
   * only place a visitor meets the service, and with it the detail does not
   * have to be repeated on a path page somebody is skimming.
   */
  featureHref?: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  ctaLabel: string;
}

export const pathContent: Record<PathId, PathPage> = {
  grow: {
    metaTitle: "Websites and marketing for small business",
    metaDescription:
      "Websites, branding, business listings on Google, Facebook, Instagram, Yelp and Nextdoor, QR marketing and hosting for small businesses across Chicagoland and beyond.",
    heroTitle: "Get found. Get called.",
    heroLede:
      "You need the phone to ring. We build everything that makes that happen - the website, the Google listing, the signs on the lawn, and the system that catches every enquiry.",
    processTitle: "How it works",
    process: [
      {
        title: "A twenty-minute call",
        body: "What you do, and who you want calling you. If we are not a fit you hear it on this call, not after an invoice.",
      },
      {
        title: "Design and build",
        body: "You see it before it is built, and again before it goes live. Your words and your prices, written the way you would say them in someone’s driveway.",
      },
      {
        title: "Launch",
        body: "Live on your domain, and showing up when someone nearby searches for what you do. Any QR codes handed over as scalable files, ready for whoever makes your signs.",
      },
      {
        title: "Care",
        body: "It keeps working, and one person answers when it does not - the same person who built it. Cancel whenever.",
      },
    ],
    featureEyebrow: "The part most people skip",
    featureTitle: "A yard sign that actually does something",
    featureBody:
      "Most signs end at a phone number nobody dials. We design the code and the page it opens, and the neighbour on the sidewalk becomes an enquiry in your pocket before they have walked away.",
    featurePoints: [
      "A QR code as a scalable file, for signs, stickers, flyers or a truck",
      "Opens a page built for one offer, not your homepage",
      "You know which sign produced which call",
    ],
    featureHref: "/services/qr-signage",
    faqs: [
      {
        q: "Do I own the website?",
        a: "Yes. You own the site, the domain and the content. If you ever leave, it goes with you - no hostage situation and no export fee.",
      },
      {
        q: "Who owns the Google, Facebook and other listing pages?",
        a: "You do, always, and they are created in your name from the start. Good Looking Digital gets delegated access to do the work and nothing more. If we stop working together you keep the pages, the reviews and the history.",
      },
      {
        q: "Can I edit my own text?",
        a: "Yes, and you will never be charged monthly for the privilege. For bigger changes, send them over and they are usually done the same week.",
      },
      {
        q: "How long does it take?",
        a: "A straightforward business site is typically two to four weeks from the first call, and most of that is waiting on photos and copy rather than on build time.",
      },
      {
        q: "What is lead capture, exactly?",
        a: "Everything that happens once someone is interested: the form, the database behind it, the alert that reaches you in seconds, the confirmation that reaches your customer, and a reminder if nobody has called them back. It is not advertising - we do not make the enquiries appear, we make sure none of them are lost.",
      },
      {
        q: "Do you run Facebook or Google ads?",
        a: "Not today. We set up your pages and profiles properly and build the pages ads would point at, but managing ad spend is not a service we take on yet. If that is what you need now, we will tell you rather than learn on your budget.",
      },
    ],
    ctaTitle: "Tell us what your business needs to do.",
    ctaBody:
      "Describe the work and who you want calling you. You will get a plan and a price, not a brochure.",
    ctaLabel: "Start a project",
  },
  platform: {
    metaTitle: "Custom applications, integrations and test automation",
    metaDescription:
      "Customer portals, custom web applications, workflow automation, API integrations and Playwright end-to-end test automation for companies that outgrew their website.",
    heroTitle: "Ship it. Then keep it working.",
    heroLede:
      "Portals, dashboards, integrations and the automated coverage that lets you deploy on a Friday. Available on applications we did not build.",
    processTitle: "How we engage",
    process: [
      {
        title: "Assessment",
        body: "A paid, fixed-price review of what you already have - architecture, critical workflows, performance, accessibility, test coverage and technical debt - ending in a prioritised list. Low risk, and it credits toward the build if you go ahead.",
      },
      {
        title: "Scope and price",
        body: "Fixed scope and fixed price wherever the work allows it. Where it genuinely cannot be fixed up front, you get a rate and an agreed ceiling rather than an open meter.",
      },
      {
        title: "Build in increments",
        body: "Working software you can click through, not status reports. Deployed to a preview environment from the first week, so nobody is guessing what is being built.",
      },
      {
        title: "Support",
        body: "A retainer for changes, monitoring and test maintenance - handled by the person who wrote it, not whoever is free that week. Or a clean handover to your team with documentation, which is equally fine and not treated as a failure.",
      },
    ],
    featureEyebrow: "Why it keeps working",
    featureTitle: "Tested like software, because it is software",
    featureBody:
      "Most agencies hand over an application and hope. We write automated tests over the flows that lose you money when they break, then run them on every change - so a broken checkout is caught by CI rather than reported by your customer.",
    featurePoints: [
      "Automated Playwright tests over your core functionality - login, checkout, booking and permissions",
      "Cross-browser: Chromium, Firefox and WebKit",
      "Wired into CI so it runs on every push",
      "Available on applications we did not build",
    ],
    faqs: [
      {
        q: "Can you work on an application you did not build?",
        a: "Yes, and it is one of the more common engagements. Test automation in particular does not require having written the application - often the opposite, since a fresh reader finds the assumptions the original team stopped seeing.",
      },
      {
        q: "What stack do you work in?",
        a: "TypeScript and JavaScript across React, Next.js and Angular on the front end; Node and Express or Java and Spring Boot on the back; SQL and MongoDB for data. Playwright and Cypress for end-to-end coverage, Vitest, Jest and React Testing Library for unit tests, JUnit and Rest Assured on the Java side. Deployed on AWS, Google Cloud or Pivotal Cloud Foundry, with Docker, Kubernetes and Jenkins or GitHub Actions behind it. Ten years of it, including for a Fortune 5 company - not a design studio subcontracting the hard part.",
      },
      {
        q: "What does automation actually cover?",
        a: "Workflow automation and API integrations between systems you already run: moving data between them, triggering notifications, and removing repeated manual steps. It does not cover desktop or robotic process automation of legacy software, which we do not take on.",
      },
      {
        q: "Fixed price or hourly?",
        a: "Fixed price wherever the scope can be pinned down, which covers most defined projects. Discovery-heavy or open-ended work is quoted at a rate with an agreed ceiling.",
      },
    ],
    ctaTitle: "Start with an assessment.",
    ctaBody:
      "A fixed-price review of what you have, with a prioritised list of what to do about it. It credits toward the build if you go ahead.",
    ctaLabel: "Book an assessment",
  },
};

/* ------------------------------------------------------------------ */
/* Stage 05 - pricing and about                                        */
/* ------------------------------------------------------------------ */

/**
 * Care plan tiers. Shown by name and contents only since 28 Nov 2026; the
 * monthly price is part of the quote (see quote.ts).
 */
export const carePlans = [
  {
    name: "Essential",
    forWho: "A business site that needs to stay up and stay current",
    includes: [
      "Hosting, SSL, and instant rollback if an update goes wrong",
      "Uptime monitoring",
      "Security and dependency updates",
      "Small text and photo changes",
      "Email support, replies within two business days",
    ],
  },
  {
    name: "Growth",
    forWho: "A site that keeps changing as the business does",
    includes: [
      "Everything in Essential",
      "Content updates and new pages as needed",
      "A monthly note on traffic and enquiries",
      "Google Business Profile kept current",
      "Priority response, same business day",
    ],
    featured: true,
  },
  {
    name: "Care+",
    forWho: "A site or application doing real work every day",
    includes: [
      "Everything in Growth",
      "Ongoing improvements, not just fixes",
      "Quarterly review of what is and is not working",
      "Automated test maintenance where applicable",
      "Direct line, same-day response",
    ],
  },
];

/** How pricing works. Written to pre-empt the awkward parts of a first call. */
export const pricingPrinciples = [
  {
    title: "Fixed price wherever it can be fixed",
    body: "Most defined projects get a number before work starts, and that number does not move unless you change what you asked for. Open-ended work gets a rate and an agreed ceiling instead of a running meter.",
  },
  {
    title: "Built for you, so priced for you",
    body: "Every site and application is written for the business it is for, not dropped into a template. A five-page site for a landscaper and one for a law firm are not the same job, so they are not the same price. You get the number for yours, in writing, within one business day.",
  },
  {
    title: "No lock-in",
    body: "Care plans are month to month. You own the site, the domain, the content and your Google, Facebook and other listing pages from day one. Leaving is a matter of pointing DNS somewhere else, not negotiating a release.",
  },
];

/** What actually moves a number up or down. Honesty here saves a bad call later. */
export const pricingFactors = [
  { factor: "Number of pages", effect: "Direct" },
  { factor: "Whether copy and photos exist", effect: "Large" },
  { factor: "Custom design vs. adapting a layout", effect: "Large" },
  { factor: "Logins, databases or payments", effect: "Large" },
  { factor: "Integrations with tools you already run", effect: "Moderate" },
  { factor: "Automated test coverage", effect: "Moderate" },
  { factor: "Migrating content from an old site", effect: "Moderate" },
  { factor: "How fast you need it", effect: "Moderate" },
];

export const pricingFaqs = [
  {
    q: "Is a small job worth your time?",
    a: "Yes. From a simple one-page site to a full platform, every quote is sized to the job, and plenty of good working relationships start with something small.",
  },
  {
    q: "Does asking for a quote commit me to anything?",
    a: "No. The quote is free and comes with no obligation. If it is not right for you, that is the end of it, and nobody chases you.",
  },
  {
    q: "Why is there no price list?",
    a: "Because nothing here comes off a shelf. Every site and application is built for the business it is for, so a price list would either overcharge the small jobs or undersell the big ones. Tell us what you need and you get a fixed price for your job, in writing, within one business day.",
  },
  {
    q: "Do you take payment in stages?",
    a: "Yes. Typically a deposit to start, and the balance on launch. Larger projects are split across milestones so you are never far ahead of what has been delivered.",
  },
  {
    // People are too polite to ask this and then wonder about it anyway. The
    // fourteen days matches clause 5.3 of the services agreement, so the site
    // and the contract say the same thing.
    q: "How do I actually pay?",
    a: "An invoice arrives by email with a link to pay it, by bank transfer or by card. There is no account to create and no portal to log into. Invoices are due fourteen days from the date on them, and care plans are billed monthly on the same card or account.",
  },
  {
    q: "What is not included?",
    a: "Domain registration, third-party subscriptions, stock photography, sign printing and advertising spend are paid by you directly. Nothing is marked up quietly.",
  },
  {
    q: "Is the assessment fee wasted if I do not go ahead?",
    a: "No. You keep the findings and the prioritised list, and they are written so another developer could act on them. If you do go ahead with us, the fee credits toward the build.",
  },
  {
    q: "Do you work with tight budgets?",
    a: "Sometimes, if the scope shrinks to match. What we will not do is quietly cut corners to hit a number - you will get told what a smaller budget buys and what it leaves out.",
  },
];

/**
 * About page copy.
 */
export const about = {
  /**
   * The face beside the bio. A tagline, so it may keep its contraction. The
   * joke leans on the name: the claim is made for the work, not the founder.
   */
  portrait: {
    src: "/about/raf.webp",
    width: 1024,
    height: 1280,
    alt: "Raf, founder of Good Looking Digital, in a grey suit, smiling with his arms crossed",
    greeting: "Hi, I'm Raf.",
    tagline: "The good-looking part is the websites.",
    role: "Founder, Good Looking Digital",
  },
  metaTitle: "About",
  metaDescription:
    "Close to twenty years in technology, the last ten building full-stack software for enterprise clients including a Fortune 5 company. Now building websites and applications for businesses in Mokena, across Chicagoland, and anywhere else with a browser.",
  heroTitle: "An engineer who cares what it looks like and how it performs.",
  heroLede:
    "Close to twenty years in technology. The last ten building full-stack software for large American companies, including a Fortune 5. Based in Illinois, working across Chicagoland - and anywhere else with a browser.",
  /**
   * Three paragraphs, not five. The cut version ran to 293 words and the
   * `highlights` list directly beneath it already named the capabilities the
   * first and fourth paragraphs spent most of their length describing: the
   * enterprise scale, the user research, the UI/UX years, the stakeholder
   * work, the testing. Saying both was not emphasis, it was the same claim
   * twice at a point where the reader is deciding whether to keep reading.
   */
  story: [
    "Most of that time has been on enterprise applications used by thousands of people, at a Fortune 5 company and other large American names. Front end in React and Angular, back end in Java and Spring Boot or Node, SQL and MongoDB behind it, AWS and Google Cloud underneath, and testing at every level from unit to end-to-end.",
    "The range is deliberate. Working across all of it means a project is not passed between three companies before it is finished. It also means the person you speak to on the first call is the person writing the code, and the person who answers when something breaks two years later. Agencies tend to put a salesperson in front and someone junior behind.",
    "What I care about most is the whole product: how it looks, how well it works, and how it feels to the person on the other side of the screen. Plenty of people can make something look good, and plenty can make something work. Doing both on the same project, with no handoff in the middle, is what the name means.",
  ],
  /**
   * One real project, told plainly. No client named and no confidential
   * detail - the outcome is the point.
   */
  signature: {
    eyebrow: "The one I am most pleased with",
    title: "We took a team out of spreadsheets",
    body: [
      "A group of business analysts spent their days entering large volumes of data into shared spreadsheets. Worse than the typing was the waiting - a file checked out by one person was locked to everyone else, so work queued up behind whoever had it open.",
      "The team I was on built them a real application instead: an interface they could actually navigate, a backend and database behind it, and validation that caught mistakes as they typed rather than a week later. Their data entry time dropped substantially and the bottleneck disappeared.",
      "The thanks kept arriving for months afterwards. Not for the architecture - for giving them their afternoons back. That was at a Fortune 5 company, and it is still the work I am most pleased with.",
    ],
  },
  /** Things that are unusual for a solo developer, and worth saying plainly. */
  highlights: [
    "Enterprise applications used by thousands, internal and customer-facing",
    "User interviews and user-experience research, run first-hand",
    "Years working alongside dedicated UI/UX teams",
    "Senior business stakeholder management",
    "Full ownership from database schema to the last pixel",
    "Automated testing at unit, integration and end-to-end level",
  ],
  /**
   * Under the highlights, because they are the claims a stranger cannot check
   * from here. The wording is the owner's. A resume and LinkedIn are offered
   * on request rather than linked: the business page stays separate from a
   * personal profile unless somebody asks.
   */
  verify: {
    title: "Check any of it",
    body: "Everything on this page can be verified. Before you hire, ask for a resume, LinkedIn, or anything else you would want to confirm, and you will get it.",
    cta: "Ask by email",
    subject: "Verifying your experience",
  },
  principles: [
    {
      title: "Say the number early",
      body: "A fixed quote within one business day of hearing what you need, in writing, before any work starts. If a project is not a fit for the budget, that conversation happens on the first call rather than after three meetings.",
    },
    {
      title: "Build the proof, then make the claim",
      body: "Every capability on this site is one the work can back. When something is not offered yet, it says so plainly rather than being quietly implied.",
    },
    {
      title: "Test what ships",
      body: "The flows that lose you money get automated tests, so a broken form is caught by a machine rather than reported by a customer who gave up.",
    },
    {
      title: "You own everything",
      body: "The site, the domain, the content, the listing pages. Access is delegated, never held hostage. Leaving should be easy, which is why it is.",
    },
  ],
  /** Saying what you do not do reads as confidence, not limitation. */
  limits: [
    "Advertising spend is not managed here - pages and profiles are set up, but campaigns are not run",
    "Desktop and robotic process automation of legacy software is out of scope",
    "This runs alongside a full-time job, so timelines are honest rather than optimistic",
    "Work that would be better served by a large agency gets said out loud",
  ],
} as const;

/**
 * The stack, grouped for a technical reader scanning for a match.
 * Only list what can actually be delivered - this is the section a technology
 * director will check hardest.
 */
export const stack = [
  {
    group: "Front end",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Angular",
      "HTML & CSS",
    ],
  },
  {
    group: "Back end",
    items: ["Node", "Express", "Java", "Spring Boot", "REST APIs"],
  },
  {
    group: "Data",
    items: ["MongoDB", "SQL", "PostgreSQL"],
  },
  {
    group: "Quality",
    items: [
      "Playwright",
      "Cypress",
      "Vitest",
      "Jest",
      "React Testing Library",
      "JUnit",
      "Rest Assured",
    ],
  },
  {
    group: "Delivery",
    items: ["CI/CD", "GitHub Actions", "Jenkins", "Docker", "Kubernetes"],
  },
  {
    group: "Cloud",
    items: ["AWS", "Google Cloud", "Pivotal Cloud Foundry", "Vercel", "Render"],
  },
  {
    group: "Working in your environment",
    items: ["Git", "Bitbucket", "Jira", "Code review", "Pull request workflow"],
  },
] as const;

/**
 * The signing page.
 *
 * Its first job is practical: a client who has just been sent an agreement
 * needs to sign it without owning a printer. Its second job is that a prospect
 * reading it sees we built the tool rather than resold one.
 *
 * The install steps are deliberately identical to the ones on sealmark.app, so
 * the two never drift into saying different things about the same four menus.
 */
export const signing = {
  metaTitle: "Sign a document",
  metaDescription:
    "Sign a PDF in your browser - no printer, no scanner, no account and no fee. Your document is never uploaded. Built by Good Looking Digital, and free for anyone to use.",
  eyebrow: "Signing",
  title: "No printer. No scanner. No account.",
  lede: "If we have sent you an agreement, this is where you sign it. Open the tool, place your signature, and save the file straight back to your device. It is free, and your document never leaves your browser.",
  toolUrl: "https://sealmark.app",
  toolName: "Sealmark",
  steps: [
    {
      title: "Open the tool and choose your document",
      body: "A PDF, or photographs of a paper document. If yours is a Word or Pages file, save it as a PDF first and the tool will show you how.",
    },
    {
      title: "Place your signature and sign",
      body: "Draw your signature or pick a style, drop it where it belongs, and add the date. Nothing is uploaded while you do it.",
    },
    {
      title: "Save it back to your device",
      body: "You get the signed PDF and a verification file proving the document has not been altered since. Send both back to us and we are done.",
    },
  ],
  /** Lifted verbatim from sealmark.app so the wording cannot drift. */
  install: [
    {
      where: "Chrome or Edge, on a computer",
      how: 'Click the install icon at the right-hand end of the address bar. If it is not there, open the browser menu and look for "Install".',
    },
    {
      where: "Safari, on a Mac",
      how: 'File menu, then "Add to Dock".',
    },
    {
      where: "iPhone or iPad",
      how: 'Tap the Share button, then "Add to Home Screen".',
    },
    {
      where: "Android",
      how: 'Open the browser menu, then "Install app" or "Add to Home screen".',
    },
  ],
  privacy: [
    "Your document is never uploaded. It is opened, signed and saved inside your own browser.",
    "There is no account to create, nothing to install unless you want to, and no fee.",
    "Every signed file carries a record proving it has not changed since it was signed.",
  ],
} as const;
