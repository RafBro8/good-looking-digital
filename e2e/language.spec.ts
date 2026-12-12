import { expect, test } from "@playwright/test";

/**
 * English and Polish.
 *
 * The Polish site is only worth having if a Polish reader can get to it in
 * one click, stays in it, and comes back to it. These check the switch, the
 * page itself, and the memory of the choice, which lives in localStorage and
 * a boot script rather than a cookie (the privacy notice promises none).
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

test("a visitor who chose Polish comes back to Polish", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header");

  await header.getByRole("link", { name: "PL", exact: true }).first().click();
  await expect(page).toHaveURL(/\/pl$/);

  // A fresh visit to the root lands on the Polish home page...
  await page.goto("/");
  await expect(page).toHaveURL(/\/pl$/);

  // ...until they choose English again.
  await header.getByRole("link", { name: "EN", exact: true }).first().click();
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("h1")).toHaveText("Looks good. Works even better.");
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
