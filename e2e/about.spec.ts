import { expect, test } from "@playwright/test";

/**
 * The About page puts a face to the name. A broken image or a portrait that
 * spills off a phone would undo the point of adding it, so both are checked.
 */
test("the about page shows who you will be talking to", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");

  const portrait = page.getByRole("img", {
    name: /Raf, founder of Good Looking Digital/,
  });
  await portrait.scrollIntoViewIfNeeded();
  await expect(portrait).toBeVisible();
  await expect
    .poll(() => portrait.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);

  await expect(page.getByText("Hi, I'm Raf.")).toBeVisible();

  const box = await portrait.boundingBox();
  expect(box && box.x + box.width).toBeLessThanOrEqual(390);
});
