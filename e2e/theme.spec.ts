import { expect, test } from "@playwright/test";

/**
 * Navy is the house look, so it is what a first visit gets, even on a device
 * set to light. The switch is still the visitor's, and once they have used it
 * their choice wins on every later page.
 */
test.use({ colorScheme: "light" });

test("a first visit is navy even on a light device, and the switch is remembered", async ({
  page,
}) => {
  await page.goto("/");

  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "dark");
  const paper = () =>
    page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await paper()).toBe("rgb(11, 22, 38)");

  await page
    .locator("header")
    .getByRole("button", { name: /switch between light and dark/i })
    .click();
  await expect(root).toHaveAttribute("data-theme", "light");

  await page.goto("/about");
  await expect(root).toHaveAttribute("data-theme", "light");
  expect(await paper()).toBe("rgb(247, 242, 232)");
});
