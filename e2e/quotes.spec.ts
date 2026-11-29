import { test, expect } from "@playwright/test";

import { INCLUDED_LABEL, quoteHref } from "@/lib/quote";
import { services } from "@/lib/services";
import { serviceAnchor } from "@/lib/site";
import { towns } from "@/lib/towns";

/**
 * Since 28 Nov 2026 the site publishes no prices: every service gets a fixed
 * quote within one business day instead (see src/lib/quote.ts), with no
 * exceptions.
 *
 * These specs hold that decision in place: the quote links do what they
 * promise, branding reads as part of a website rather than a separate job,
 * and no price creeps back onto a page.
 */

const PAGES = [
  "/",
  "/grow",
  "/platform",
  "/pricing",
  "/work",
  "/contact",
  "/about",
  ...services.map((s) => `/services/${s.slug}`),
  ...towns.map((t) => `/${t.slug}`),
];

test.describe("quotes instead of a price list", () => {
  test("a quote link opens the form with the service filled in", async ({
    page,
  }) => {
    await page.goto(quoteHref("Website design and build"));

    await expect(page.getByText("Quote for", { exact: true })).toBeVisible();
    await expect(page.locator("#path")).toHaveValue("grow");
    await expect(page.locator("#message")).toHaveValue(
      /Website design and build/,
    );
  });

  test("branding comes with a website, not as a separate quote", async ({
    page,
  }) => {
    await page.goto("/grow");
    const row = page.locator(`#${serviceAnchor("Logo and brand identity")}`);
    await expect(row).toContainText(INCLUDED_LABEL);
    await expect(row.locator("a[href^='/contact']")).toHaveCount(0);

    // The branding page asks for a website quote, and the form says so.
    await page.goto("/services/logo-design");
    await page.getByRole("link", { name: "Get your website quote" }).click();
    await expect(page.locator("#message")).toHaveValue(
      /Website design and build/,
    );
  });

  test("no page publishes a price", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      // Dropdown options are left out: the contact form asks for the
      // visitor's own budget in ranges, which is their number, not ours.
      const text = await page.locator("main").evaluate((main) => {
        const copy = main.cloneNode(true) as HTMLElement;
        copy.querySelectorAll("select").forEach((el) => el.remove());
        document.body.appendChild(copy);
        const visible = copy.innerText;
        copy.remove();
        return visible;
      });
      const prices = [...text.matchAll(/\$\s?\d[\d,]*/g)].map((m) =>
        m[0].replace(/\s/g, ""),
      );
      expect(prices, `${path} shows a price`).toEqual([]);
    }
  });
});
