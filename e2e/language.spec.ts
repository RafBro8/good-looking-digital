import { expect, test } from "@playwright/test";

/**
 * English and Polish.
 *
 * The Polish site is only worth having if a Polish reader can get to it in
 * one click and stays in it. These check the switch, the page itself, and the
 * memory of the choice, which lives in sessionStorage and a boot script
 * rather than a cookie (the privacy notice promises none). It lasts for the
 * visit: closing the tab forgets it.
 */

test("the Polish home page is in Polish", async ({ page }) => {
  await page.goto("/pl");

  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
  await expect(page.locator("h1")).toHaveText(
    "Dobrze wygląda. Działa jeszcze lepiej.",
  );
  await expect(page).toHaveTitle(/Dobrze wygląda/);

  // Google pairs the two pages through these, both ways.
  for (const [lang, href] of [
    ["en", "https://goodlookingdigital.com"],
    ["pl", "https://goodlookingdigital.com/pl"],
  ]) {
    await expect(
      page.locator(`link[rel="alternate"][hreflang="${lang}"]`),
    ).toHaveAttribute("href", href);
  }
});

test("a first visit is in English, unless the phone is set to Polish", async ({
  browser,
}) => {
  // English for everyone by default...
  const english = await browser.newContext({ locale: "en-US" });
  const first = await english.newPage();
  await first.goto("/");
  await expect(first).toHaveURL(/\/$/);
  await expect(first.locator("html")).toHaveAttribute("lang", "en");
  await english.close();

  // ...and Polish for a phone whose first language is Polish.
  const polish = await browser.newContext({ locale: "pl-PL" });
  const page = await polish.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/pl$/);
  await expect(page.locator("h1")).toHaveText(
    "Dobrze wygląda. Działa jeszcze lepiej.",
  );

  // Choosing English on that phone is remembered over the phone's setting.
  await page
    .locator("header")
    .getByRole("link", { name: "EN", exact: true })
    .first()
    .click();
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  // And a link to an English page is never redirected, Polish phone or not.
  await page.evaluate(() => sessionStorage.clear());
  await page.goto("/about");
  await expect(page).toHaveURL(/\/about$/);
  await polish.close();
});

/**
 * The owner saw Polish on an English laptop and asked for this to be
 * triple-checked. The only thing that sends the root to Polish is a Polish
 * first language or a click on PL, so every other setup must stay English,
 * including the ones most likely to trip a looser check.
 */
test("nobody whose first language is not Polish is sent to Polish", async ({
  browser,
}) => {
  const setups: { name: string; languages: string[] }[] = [
    { name: "US English", languages: ["en-US", "en"] },
    { name: "British English", languages: ["en-GB", "en"] },
    {
      name: "English first, Polish second",
      languages: ["en-US", "pl-PL", "pl"],
    },
    { name: "Spanish", languages: ["es-MX", "es"] },
    { name: "Ukrainian", languages: ["uk-UA", "uk"] },
    { name: "no language at all", languages: [] },
  ];

  for (const { name, languages } of setups) {
    const context = await browser.newContext({
      locale: languages[0] ?? "en-US",
    });
    await context.addInitScript((list) => {
      Object.defineProperty(navigator, "languages", { get: () => list });
      Object.defineProperty(navigator, "language", {
        get: () => list[0] ?? "",
      });
    }, languages);
    const page = await context.newPage();
    await page.goto("/");
    await expect(page, name).toHaveURL(/\/$/);
    await expect(page.locator("html"), name).toHaveAttribute("lang", "en");
    await expect(page.locator("h1"), name).toHaveText(
      "Looks good. Works even better.",
    );
    await context.close();
  }

  // Reading a Polish page, say from a search result, is not a choice. Only a
  // click on PL is, so the root stays English afterwards.
  const context = await browser.newContext({ locale: "en-US" });
  const page = await context.newPage();
  await page.goto("/pl/o-nas");
  await page.goto("/pl/kontakt");
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  expect(await page.evaluate(() => sessionStorage.getItem("gld-lang"))).toBe(
    null,
  );
  await context.close();
});

test("the language switch keeps you on the same page", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header");

  await header.getByRole("link", { name: "PL", exact: true }).first().click();
  await expect(page).toHaveURL(/\/pl$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");

  await header.getByRole("link", { name: "EN", exact: true }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("a visitor who chose Polish stays in Polish for the visit", async ({
  page,
}) => {
  await page.goto("/");
  const header = page.locator("header");

  await header.getByRole("link", { name: "PL", exact: true }).first().click();
  await expect(page).toHaveURL(/\/pl$/);

  // Going back to the root during the visit lands on the Polish home page...
  await page.goto("/");
  await expect(page).toHaveURL(/\/pl$/);

  // ...until they choose English again.
  await header.getByRole("link", { name: "EN", exact: true }).first().click();
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("h1")).toHaveText("Looks good. Works even better.");
});

/**
 * The owner's call (14 Dec 2026): an English laptop that once clicked PL
 * must not keep opening in Polish. The choice is for the visit, so a new tab,
 * and a browser closed and reopened, start from the browser's language again.
 * An old choice left in localStorage by the previous version is ignored and
 * cleared.
 */
test("closing the tab forgets the language choice", async ({ browser }) => {
  const context = await browser.newContext({ locale: "en-US" });
  const page = await context.newPage();
  await page.goto("/");
  await page
    .locator("header")
    .getByRole("link", { name: "PL", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/pl$/);
  await page.close();

  const next = await context.newPage();
  await next.goto("/");
  await expect(next).toHaveURL(/\/$/);
  await expect(next.locator("html")).toHaveAttribute("lang", "en");

  // A visitor whose browser still holds the old, permanent choice.
  await next.evaluate(() => localStorage.setItem("gld-lang", "pl"));
  await next.goto("/");
  await expect(next).toHaveURL(/\/$/);
  expect(await next.evaluate(() => localStorage.getItem("gld-lang"))).toBe(
    null,
  );
  await context.close();
});

test("the Polish page fits a 320px phone too", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/pl");

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow, "the page scrolls sideways").toBeLessThanOrEqual(0);

  // The switch is on screen in full, not pushed off the edge by the nav.
  const box = await page
    .locator("header nav[aria-label='Język']")
    .last()
    .boundingBox();
  expect(box, "the language switch is not rendered").not.toBeNull();
  expect(box!.x + box!.width).toBeLessThanOrEqual(320);
});

test("a phone menu that does not fit puts the rest under More", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/pl");
  const row = page
    .locator("header nav")
    .filter({ has: page.getByRole("button") });

  // Not all five fit beside the switches at 375px, so some sit under More...
  const more = row.getByRole("button", { name: /Więcej/ });
  await expect(more).toBeVisible();
  await expect(
    row.getByRole("link", { name: "O nas", exact: true }),
  ).toHaveCount(0);

  // ...one tap away, and gone again on Escape.
  await more.click();
  await expect(more).toHaveAttribute("aria-expanded", "true");
  await expect(
    row.getByRole("link", { name: "O nas", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(more).toHaveAttribute("aria-expanded", "false");

  // And it is right before the page's JavaScript arrives, not after: with
  // React's scripts blocked, the row is still measured and More is there.
  // Waiting for hydration left the menu wrong for a moment on every load.
  const bare = await page.context().newPage();
  await bare.setViewportSize({ width: 375, height: 667 });
  await bare.route(/\/_next\/static\/chunks\/.*\.js/, (route) => route.abort());
  await bare.goto("/pl", { waitUntil: "domcontentloaded" });
  await expect(
    bare.locator("header").getByRole("button", { name: /Więcej/ }),
  ).toBeVisible();
  await expect(
    bare.locator("header").getByRole("link", { name: "O nas", exact: true }),
  ).toHaveCount(0);
  await bare.close();

  // Where everything fits, there is no More at all.
  await page.setViewportSize({ width: 800, height: 667 });
  await expect(
    page.locator("header").getByRole("button", { name: /Więcej/ }),
  ).toHaveCount(0);
  for (const label of [
    "Rozwój firmy",
    "Platformy",
    "Realizacje",
    "Wycena",
    "O nas",
  ]) {
    await expect(
      page.locator("header").getByRole("link", { name: label, exact: true }),
    ).toBeVisible();
  }
});
