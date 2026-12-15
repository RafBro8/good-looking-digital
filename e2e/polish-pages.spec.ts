import { expect, test } from "@playwright/test";

import { polishPathFor } from "@/lib/i18n";
import {
  CONSENT_DISCLOSURE,
  CONSENT_DISCLOSURE_PL,
  CONSENT_LABEL,
  CONSENT_LABEL_PL,
  digitsOf,
} from "@/lib/consent";
import { aboutPl } from "@/lib/pl-about";
import { notFoundWords } from "@/components/NotFoundView";
import { contactWords, formWords } from "@/lib/pl-contact";
import { pathContentPl } from "@/lib/pl-paths";
import { pricingWords } from "@/lib/pl-pricing";
import { signingPl } from "@/lib/pl-sign";
import { polishServicePath, servicePlFor } from "@/lib/pl-services";
import { polishTownPath, townPlFor } from "@/lib/pl-towns";
import { workMetaPl, workProjectPl } from "@/lib/pl-work";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { towns } from "@/lib/towns";
import { caseStudyProjects } from "@/lib/work";

import { uniqueEmail, withDb } from "./support/db";

/**
 * The Polish pages beyond the home page: services and towns (stage 2), and
 * Grow, Platform, the showcase, its case studies, pricing and about (stage 3),
 * and the contact page and its quote form (stage 4a). The 404 page stays
 * English for every address, by choice.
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

/** The single pages, each with the heading its Polish twin should show. */
const singlePages = [
  { english: "/grow", heading: pathContentPl.grow.heroTitle },
  { english: "/platform", heading: pathContentPl.platform.heroTitle },
  { english: "/work", heading: workMetaPl.title },
  { english: "/pricing", heading: pricingWords.pl.heroTitle },
  { english: "/about", heading: aboutPl.heroTitle },
  { english: "/contact", heading: contactWords.pl.title },
  { english: "/sign", heading: signingPl.title },
  {
    english: "/privacy",
    heading: "Co zbieramy i czego nigdy z tym nie robimy",
  },
  { english: "/terms", heading: "Regulamin" },
  { english: "/text-alerts", heading: "SMS, gdy ktoś wyśle zapytanie" },
  ...caseStudyProjects.map((project) => ({
    english: `/work/${project.caseStudy.slug}`,
    heading: workProjectPl(project).caseStudy!.title,
  })),
];

test("every single page has a Polish twin that points back", async ({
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
    .getByRole("link", { name: "Zobacz, jak powstał projekt" })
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

test("the Polish quote form answers in Polish, and the enquiry arrives marked Polish", async ({
  page,
}) => {
  // Same bucket as the lead-capture specs: five submissions an hour per
  // client, so it is emptied first rather than shared by luck.
  await withDb((db) => db.collection("rate_limits").deleteMany({}));
  const w = formWords.pl;
  const email = uniqueEmail("polish");

  await page.goto("/pl/kontakt?service=hosting-and-care#quote");
  await expect(page.getByText(w.quoteForBody)).toBeVisible();
  const message = page.locator("#message");
  await expect(message).toHaveValue(w.prefill("Hosting i opieka"));

  await page.locator("#name").fill("Anna Wiśniewska");
  await page.locator("#email").fill("nie-adres");
  await message.fill(
    `${w.prefill("Hosting i opieka")}Mamy salon w Mokenie i stronę, której nikt nie aktualizuje.`,
  );
  await page.getByRole("button", { name: w.send }).click();
  await expect(page.getByRole("alert").first()).toHaveText(
    "To nie wygląda na adres e-mail.",
  );

  await page.locator("#email").fill(email);
  await page.getByRole("button", { name: w.send }).click();
  await expect(page.getByRole("status")).toContainText(w.sentTitle, {
    timeout: 20_000,
  });
  // The whole thank-you, read as a sentence: Polish puts a comma before "a".
  await expect(page.getByRole("status")).toContainText(w.sentSaved);
  await expect(page.getByRole("status")).toContainText(
    `${w.wantInWriting} ${w.emailWord} ${site.email}, ${w.samePlace}`,
  );

  // The owner reads the stored lead: values stay English so they sort and
  // filter the same as every other lead, and the language says how to reply.
  const stored = await withDb((db) =>
    db.collection("leads").findOne({ email }),
  );
  expect(stored?.locale).toBe("pl");
  expect(stored?.path).toBe("grow");
  expect(stored?.message).toMatch(/^Proszę o wycenę: Hosting i opieka\./);
});

test("an address that does not exist gets the English not-found page, Polish ones too", async ({
  page,
}) => {
  // Checked in the HTML the server sends as well as on screen, and with no
  // React errors: the page used to arrive in one language and switch to the
  // other in the browser. Only React's errors count here, because WebKit also
  // reports the link prefetches it cancels on every page.goto.
  const errors: string[] = [];
  page.on("pageerror", (error) => {
    if (/react|hydrat|#41[89]|#42[35]/i.test(error.message))
      errors.push(error.message);
  });

  for (const address of [
    "/pl/nie-ma-takiej-strony",
    "/pl/uslugi/nie-ma",
    "/pl/realizacje/nie-ma",
    "/pl/nie/ma",
    "/no-such-page",
  ]) {
    const response = await page.goto(address);
    expect(response?.status(), address).toBe(404);
    expect(await response?.text(), address).toContain(notFoundWords.title);
    await expect(page.locator("h1"), address).toHaveText(notFoundWords.title);
    // Marked English, so a screen reader does not read it in a Polish voice.
    await expect(page.locator('div[lang="en"]:has(main)'), address).toHaveCount(
      1,
    );
    await expect(page, address).toHaveTitle(/^404 - /);
    await expect(
      page.getByRole("link", { name: notFoundWords.home }),
      address,
    ).toHaveAttribute("href", "/");
    // No page to switch language on, so EN | PL offers the two home pages
    // (on Vercel the pathname here is "/_not-found", which was a dead end).
    const header = page.locator("header");
    await expect(
      header.locator('a[hreflang="en"]').first(),
      address,
    ).toHaveAttribute("href", "/");
    await expect(
      header.locator('a[hreflang="pl"]').first(),
      address,
    ).toHaveAttribute("href", "/pl");
  }
  expect(errors).toEqual([]);
});

test("the Polish legal pages say the English is binding, and link to it", async ({
  page,
}) => {
  for (const english of ["/privacy", "/terms", "/text-alerts"]) {
    const polish = polishPathFor(english)!;
    await page.goto(polish);
    const note = page.getByText("Wiążąca jest wersja angielska");
    await expect(note, polish).toBeVisible();
    await expect(note.getByRole("link"), polish).toHaveAttribute(
      "href",
      english,
    );
  }

  // The sentences the carriers require word for word stay in English on the
  // Polish pages too, marked as English, beside their translation.
  await page.goto("/pl/prywatnosc");
  await expect(
    page.locator('[lang="en"]', {
      hasText:
        "We do not sell or share your SMS opt-in data or personal information with third parties for marketing purposes.",
    }),
  ).toHaveCount(1);
  await page.goto("/pl/regulamin");
  await expect(
    page.locator('[lang="en"]', {
      hasText: "Message and data rates may apply.",
    }),
  ).toHaveCount(1);
  await expect(
    page.locator('[lang="en"]', {
      hasText: "Lead alerts by text are optional",
    }),
  ).toHaveCount(1);
});

test("the Polish text alert form records the English wording and the translation shown under it", async ({
  page,
}) => {
  await withDb((db) => db.collection("rate_limits").deleteMany({}));
  const mobile = "630-555-0177";
  await page.goto("/pl/powiadomienia-sms");

  const box = page.locator("#consent");
  await expect(box).not.toBeChecked();
  const shown = (await page.locator("fieldset").innerText()).replace(
    /\s+/g,
    " ",
  );
  for (const words of [
    CONSENT_LABEL,
    CONSENT_DISCLOSURE,
    CONSENT_LABEL_PL,
    CONSENT_DISCLOSURE_PL,
  ])
    expect(shown).toContain(words);

  // An unticked box is refused, in Polish.
  await page.locator("#name").fill("Anna Nowak");
  await page.locator("#phone").fill(mobile);
  await page.getByRole("button", { name: "Włącz powiadomienia" }).click();
  await expect(page.locator("#consent-error")).toHaveText(
    "Zaznacz pole, jeśli chcesz włączyć powiadomienia.",
  );

  await box.check();
  await page.getByRole("button", { name: "Włącz powiadomienia" }).click();
  await expect(page.getByRole("status")).toContainText("Zapisane.", {
    timeout: 20_000,
  });

  const record = await withDb((db) =>
    db
      .collection("sms_consents")
      .findOne({ phone: digitsOf(mobile) }, { sort: { at: -1 } }),
  );
  expect(record?.label).toBe(CONSENT_LABEL);
  expect(record?.disclosure).toBe(CONSENT_DISCLOSURE);
  expect(record?.translation).toEqual({
    locale: "pl",
    label: CONSENT_LABEL_PL,
    disclosure: CONSENT_DISCLOSURE_PL,
  });
});
