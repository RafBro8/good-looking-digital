import { expect, test } from "@playwright/test";

import { polishPathFor } from "@/lib/i18n";
import { aboutPl } from "@/lib/pl-about";
import { pathContentPl } from "@/lib/pl-paths";
import { pricingWords } from "@/lib/pl-pricing";
import { polishServicePath, servicePlFor } from "@/lib/pl-services";
import { polishTownPath, townPlFor } from "@/lib/pl-towns";
import { workMetaPl, workProjectPl } from "@/lib/pl-work";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { towns } from "@/lib/towns";
import { caseStudyProjects } from "@/lib/work";

/**
 * The Polish pages beyond the home page: services and towns (stage 2), and
 * Grow, Platform, the showcase, its case studies, pricing and about (stage 3).
 *
 * Each English page has a Polish twin at a Polish address, and the two have
 * to find each other: through the switch for a visitor, and through hreflang
 * for Google. A Polish page that quietly links back into English, or a pair
 * that only points one way, is the kind of thing nobody notices by reading.
 */

const pages = [
  ...services.map((service) => ({
    english: `/services/${service.slug}`,
    polish: polishServicePath(service.slug),
    heading: servicePlFor(service).title,
  })),
  ...towns.map((town) => ({
    english: `/${town.slug}`,
    polish: polishTownPath(town.slug),
    heading: `Strony internetowe w miejscowości ${townPlFor(town).name}`,
  })),
];

test("every service and town page has a Polish twin, and each points at the other", async ({
  page,
}) => {
  for (const { english, polish, heading } of pages) {
    await page.goto(polish);
    await expect(page.locator("html"), polish).toHaveAttribute("lang", "pl");
    await expect(page.locator("h1"), polish).toHaveText(heading);
    await expect(page.locator('link[rel="canonical"]'), polish).toHaveAttribute(
      "href",
      `${site.url}${polish}`,
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="en"]'),
      polish,
    ).toHaveAttribute("href", `${site.url}${english}`);

    // And back: the English page names its Polish twin.
    await page.goto(english);
    await expect(
      page.locator('link[rel="alternate"][hreflang="pl"]'),
      english,
    ).toHaveAttribute("href", `${site.url}${polish}`);
  }
});

/** The stage 3 pages, each with the heading its Polish twin should show. */
const singlePages = [
  { english: "/grow", heading: pathContentPl.grow.heroTitle },
  { english: "/platform", heading: pathContentPl.platform.heroTitle },
  { english: "/work", heading: workMetaPl.title },
  { english: "/pricing", heading: pricingWords.pl.heroTitle },
  { english: "/about", heading: aboutPl.heroTitle },
  ...caseStudyProjects.map((project) => ({
    english: `/work/${project.caseStudy.slug}`,
    heading: workProjectPl(project).caseStudy!.title,
  })),
];

test("Grow, Platform, the showcase, pricing and about each have a Polish twin that points back", async ({
  page,
}) => {
  for (const { english, heading } of singlePages) {
    const polish = polishPathFor(english)!;
    expect(polish, english).toMatch(/^\/pl\//);

    await page.goto(polish);
    await expect(page.locator("html"), polish).toHaveAttribute("lang", "pl");
    await expect(page.locator("h1"), polish).toHaveText(heading);
    await expect(page.locator('link[rel="canonical"]'), polish).toHaveAttribute(
      "href",
      `${site.url}${polish}`,
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="en"]'),
      polish,
    ).toHaveAttribute("href", `${site.url}${english}`);

    await page.goto(english);
    await expect(
      page.locator('link[rel="alternate"][hreflang="pl"]'),
      english,
    ).toHaveAttribute("href", `${site.url}${polish}`);
  }
});

test("every link in the Polish menu stays in Polish", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/pl");
  const nav = page.locator("header nav").first();
  const links = await nav
    .getByRole("link")
    .evaluateAll((all) => all.map((a) => a.getAttribute("href")));

  expect(links).toEqual([
    "/pl/rozwoj",
    "/pl/platformy",
    "/pl/realizacje",
    "/pl/wycena",
    "/pl/o-nas",
  ]);
});

test("the Polish showcase opens the Polish case study, and Polish quote links still name the service", async ({
  page,
}) => {
  await page.goto("/pl/realizacje");
  await page
    .locator("main")
    .getByRole("link", { name: "Przeczytaj case study" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/pl\/realizacje\/the-good-build-co$/);
  await expect(
    page.locator("main").getByRole("link", { name: /Wszystkie jedenaście/ }),
  ).toHaveAttribute("href", "/pl/realizacje");

  // The form is still English until stage 4, and it has to know the service.
  await page.goto("/pl/wycena");
  await expect(
    page.locator("main").getByRole("link", {
      name: "Zapytaj o wycenę: Logo i identyfikacja marki",
    }),
  ).toHaveCount(0);
  await expect(
    page.locator("main").getByRole("link", {
      name: "Zapytaj o wycenę: Profile firmy w internecie",
    }),
  ).toHaveAttribute("href", /service=business-listings-setup/);
});

test("the switch on a service page goes to the same service in Polish", async ({
  page,
}) => {
  await page.goto("/services/website-design");
  await page
    .locator("header")
    .getByRole("link", { name: "PL", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/pl\/uslugi\/projektowanie-stron$/);

  await page
    .locator("header")
    .getByRole("link", { name: "EN", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/services\/website-design$/);
});

test("a Polish town page keeps the reader in Polish", async ({ page }) => {
  await page.goto(polishTownPath("web-design-mokena"));
  const main = page.locator("main");

  // The services it lists are the Polish pages...
  const website = main.getByRole("link", { name: /Projekt i budowa strony/ });
  await expect(website).toHaveAttribute(
    "href",
    polishServicePath("website-design"),
  );

  // ...and so are its neighbours.
  await expect(
    main.getByRole("link", { name: "Frankfort", exact: true }),
  ).toHaveAttribute("href", polishTownPath("web-design-frankfort"));

  // Even what only a screen reader hears: the footer icons are in Polish.
  const icons = page.locator("footer a[target='_blank']");
  for (const label of await icons.evaluateAll((links) =>
    links.map((link) => link.getAttribute("aria-label")),
  )) {
    expect(label).toMatch(/Otwiera się w nowej karcie\.$/);
  }

  // The quote link still names the service, so the form opens on it.
  await page.goto(polishServicePath("lead-capture"));
  await expect(
    page.locator("main").getByRole("link", { name: /Zapytaj o stałą wycenę/ }),
  ).toHaveAttribute("href", /service=lead-capture/);
});

test("no two Polish town pages say the same thing", () => {
  // The same doorway-page guard as the English pages, on the Polish words.
  const shingles = (text: string) => {
    const words = text
      .toLowerCase()
      .replace(/[^\p{L}0-9 ]/gu, " ")
      .split(/\s+/)
      .filter(Boolean);
    const set = new Set<string>();
    for (let i = 0; i + 4 <= words.length; i++) {
      set.add(words.slice(i, i + 4).join(" "));
    }
    return set;
  };

  const local = towns.map(townPlFor).map((town) => ({
    name: town.name,
    grams: shingles(
      [
        ...town.local.map((s) => `${s.title} ${s.body}`),
        ...town.faqs.map((f) => `${f.q} ${f.a}`),
      ].join(" "),
    ),
  }));

  for (let i = 0; i < local.length; i++) {
    for (let j = i + 1; j < local.length; j++) {
      const a = local[i];
      const b = local[j];
      const shared = [...a.grams].filter((g) => b.grams.has(g)).length;
      const union = new Set([...a.grams, ...b.grams]).size;
      expect(
        shared / union,
        `${a.name} and ${b.name} share too much Polish phrasing`,
      ).toBeLessThan(0.1);
    }
  }
});
