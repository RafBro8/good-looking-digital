import { test, expect } from "@playwright/test";

import { quoteHref } from "@/lib/quote";
import { services, serviceQuoteName } from "@/lib/services";

/**
 * The nine service pages.
 *
 * Navigation to them is covered in footer-navigation.spec.ts; this file is
 * about the pages themselves - that each one exists, says who it is, offers a
 * fixed quote with the service already named, and does not quietly 404 or
 * render empty when a slug is wrong.
 *
 * The cases are generated from services[] rather than listed, so a tenth
 * service is covered the moment it is added. A hand-kept list here would go
 * stale exactly the way the sitemap's did.
 */

test.describe("service pages", () => {
  for (const service of services) {
    test(`${service.slug} renders and offers a fixed quote`, async ({
      page,
    }) => {
      const response = await page.goto(`/services/${service.slug}`);
      expect(response?.status(), "page should not 404").toBe(200);

      // One h1, and it names the service rather than the site.
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveText(service.title);

      await expect(page).toHaveTitle(new RegExp(service.metaTitle));

      // The quote link names the service from its row in paths[], so the form
      // opens already saying what the enquiry is about. If the two lists ever
      // drift, serviceQuoteName throws at build time.
      await expect(
        page
          .getByRole("link", { name: /Get your (fixed|website) quote/ })
          .first(),
      ).toHaveAttribute("href", quoteHref(serviceQuoteName(service)));
    });
  }

  test("a page that points to another service reaches a real one", async ({
    page,
  }) => {
    const pointing = services.filter((s) => s.related);
    expect(pointing.length, "some pages point elsewhere").toBeGreaterThan(0);

    for (const service of pointing) {
      const related = service.related!;
      await page.goto(`/services/${service.slug}`);

      const link = page.getByRole("link", { name: related.linkText });
      await expect(link).toHaveAttribute("href", `/services/${related.slug}`);

      await link.click();
      await expect(page).toHaveURL(new RegExp(`/services/${related.slug}$`));
      await expect(page.locator("h1")).toHaveCount(1);
    }
  });

  test("every service page is indexable and canonical", async ({ page }) => {
    for (const service of services) {
      await page.goto(`/services/${service.slug}`);

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");
      expect(canonical, `${service.slug} canonical`).toContain(
        `/services/${service.slug}`,
      );

      // These exist to be found. A noindex here would waste the whole point
      // of writing them, and it is the sort of thing that gets copied in from
      // /start without anybody noticing.
      const robots = await page
        .locator('meta[name="robots"]')
        .count()
        .then(async (n) =>
          n
            ? await page.locator('meta[name="robots"]').getAttribute("content")
            : "",
        );
      expect(robots ?? "", `${service.slug} robots`).not.toContain("noindex");
    }
  });

  test("a slug that does not exist is a 404, not an empty page", async ({
    page,
  }) => {
    // dynamicParams is false, so an unknown slug must 404 rather than render
    // the shell with nothing in it. A stale link should look broken, because
    // it is.
    const response = await page.goto("/services/not-a-real-service");
    expect(response?.status()).toBe(404);
  });

  test("each page describes itself to a search engine, and claims nothing extra", async ({
    page,
  }) => {
    for (const service of services) {
      await page.goto(`/services/${service.slug}`);

      const raw = await page
        .locator('script[type="application/ld+json"]')
        .textContent();
      expect(raw, `${service.slug} has structured data`).toBeTruthy();

      const data = JSON.parse(raw!);
      expect(data["@type"]).toBe("Service");
      expect(data.name).toBe(service.title);
      expect(data.provider?.name).toContain("LLC");

      // No invented reviews. There are none yet, and structured data that
      // claims otherwise is both a lie and a manual action waiting to happen.
      expect(data.aggregateRating, "no invented ratings").toBeUndefined();
      expect(data.review, "no invented reviews").toBeUndefined();
    }
  });
});
