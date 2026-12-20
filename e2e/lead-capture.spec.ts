import { expect, test, type Page } from "@playwright/test";

import { TEST_DB, uniqueEmail, withDb } from "./support/db";

/**
 * The lead pipeline, tested through the browser rather than around it.
 *
 * These five specs plus the small-screen one are exactly what the test run
 * panel on the homepage names. If a spec here is renamed, renamed it in
 * src/lib/site.ts too - a panel describing tests that do not exist is worse
 * than no panel.
 */

test.describe("lead capture", () => {
  /**
   * The route allows five submissions per client per hour, and every spec here
   * submits from the same machine, so they share one bucket. Five specs used
   * to fit under it by luck; the sixth and seventh started being turned away
   * with a 429, and the failure landed on whichever spec happened to run last
   * rather than on the one that caused it.
   *
   * Clearing the bucket between specs keeps the production limit exactly as it
   * is and stops tests queueing behind each other. Three browser projects run
   * the same files, so this also stops them colliding.
   */
  test.beforeEach(async () => {
    await withDb((db) => db.collection("rate_limits").deleteMany({}));
  });

  test("visitor reaches the quote form", async ({ page }) => {
    await page.goto("/");

    // The journey a local business actually takes: the amber door, then the
    // call to action, then the form. Not a direct hop to /contact.
    await page
      .getByRole("link", { name: /grow my business/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/grow$/);

    await page
      .getByRole("link", { name: /start a project/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/contact$/);

    await expect(page.locator("#name")).toBeVisible();
    await expect(page.locator("#email")).toBeVisible();
    await expect(page.getByRole("button", { name: /send it/i })).toBeVisible();
  });

  test("a bad email address is caught", async ({ page }) => {
    await page.goto("/contact");

    await page.locator("#name").fill("Tomasz Wnuk");
    await page.locator("#email").fill("not-an-address");
    await page
      .getByRole("textbox", { name: /about the project/i })
      .fill("Residential electrician in Frankfort looking for a new website.");

    await page.getByRole("button", { name: /send it/i }).click();

    await expect(page.getByRole("alert").first()).toContainText(
      /does not look like an email/i,
    );
    // Still on the form. Nothing was accepted.
    await expect(page.getByRole("button", { name: /send it/i })).toBeVisible();
    await expect(page.getByText(/that reached us/i)).toHaveCount(0);
  });

  test("the quote form submits", async ({ page }) => {
    const email = uniqueEmail("submits");
    await page.goto("/contact");

    await page.locator("#name").fill("Dana Whitfield");
    await page.locator("#email").fill(email);
    await page
      .getByRole("textbox", { name: /about the project/i })
      .fill("Salon in Mokena. Booking is by phone and we keep missing calls.");

    await page.getByRole("button", { name: /send it/i }).click();

    await expect(page.getByRole("status")).toContainText(
      /that reached us/i,
      // Longer than the default five seconds. These four specs make a real
      // round trip through the route and into Mongo, and on a loaded machine
      // webkit was still showing "Sending..." when the assertion gave up - a
      // slow test, not a broken one, and it failed on a different spec each
      // time depending on scheduling.
      { timeout: 20_000 },
    );
  });

  test("the lead is stored, not lost", async ({ page }) => {
    const email = uniqueEmail("stored");
    await page.goto("/contact");

    await page.locator("#name").fill("Marcus Bell");
    await page.locator("#email").fill(email);
    await page.locator("#business").fill("Bell Roofing");
    await page
      .getByRole("textbox", { name: /about the project/i })
      .fill("Roofing company in Tinley Park. We need to be found on Google.");

    await page.getByRole("button", { name: /send it/i }).click();
    await expect(page.getByRole("status")).toContainText(
      /that reached us/i,
      // Longer than the default five seconds. These four specs make a real
      // round trip through the route and into Mongo, and on a loaded machine
      // webkit was still showing "Sending..." when the assertion gave up - a
      // slow test, not a broken one, and it failed on a different spec each
      // time depending on scheduling.
      { timeout: 20_000 },
    );

    // The response said yes. This checks the database agrees, which is the
    // claim that actually matters to whoever filled the form in.
    const stored = await withDb((db) =>
      db.collection("leads").findOne({ email }),
    );

    expect(stored, `no lead stored for ${email} in ${TEST_DB}`).not.toBeNull();
    expect(stored?.name).toBe("Marcus Bell");
    expect(stored?.business).toBe("Bell Roofing");
    // Untouched optional fields are absent, never null. An absent field is the
    // honest representation of "they did not tell us".
    expect(stored).not.toHaveProperty("budget");
  });

  /**
   * /grow tells a visitor "you can tell which sign produced which call", and
   * until now nothing checked it. The source field was captured and /start
   * passed it, but no spec asserted it survived to the database - the same
   * shape as the follow-up reminder that was described on the page for weeks
   * before any code existed. A claim about attribution is worth exactly as
   * much as the record it leaves behind.
   */
  test("a lead from the QR page records where it came from", async ({
    page,
  }) => {
    const email = uniqueEmail("qr-source");
    await page.goto("/start");

    await page.locator("#name").fill("Priya Raman");
    await page.locator("#email").fill(email);
    await page
      .getByRole("textbox", { name: /about the project/i })
      .fill("Scanned the code on a yard sign in Frankfort. Need a quote.");

    await page.getByRole("button", { name: /send it/i }).click();
    await expect(page.getByRole("status")).toContainText(
      /that reached us/i,
      // Longer than the default five seconds. These four specs make a real
      // round trip through the route and into Mongo, and on a loaded machine
      // webkit was still showing "Sending..." when the assertion gave up - a
      // slow test, not a broken one, and it failed on a different spec each
      // time depending on scheduling.
      { timeout: 20_000 },
    );

    const stored = await withDb((db) =>
      db.collection("leads").findOne({ email }),
    );

    expect(stored, `no lead stored for ${email} in ${TEST_DB}`).not.toBeNull();
    expect(stored?.source).toBe("qr");
  });

  /**
   * The answer to "how did you hear about us" is the only record of the
   * channels no referrer can see: a recommendation from a past client, or
   * somebody who saw the business somewhere and searched for it a week later.
   * It is also optional and easy to drop silently on the way to the database,
   * which would leave the question being asked and the answer discarded.
   */
  test("how they heard reaches the database, in their own words", async ({
    page,
  }) => {
    const email = uniqueEmail("heard-from");
    await page.goto("/contact");

    await page.locator("#name").fill("Dana Whitfield");
    await page.locator("#email").fill(email);
    await page
      .getByRole("textbox", { name: /about the project/i })
      .fill(
        "Landscaping business in Homer Glen, need a site that takes quotes.",
      );

    await page.locator("#heardFrom").selectOption("Other");
    // The box only exists once Other is chosen, so this also proves it appeared.
    await page
      .locator("#heardFromOther")
      .fill("Saw your van at the lumber yard");

    await page.getByRole("button", { name: /send it/i }).click();
    await expect(page.getByRole("status")).toContainText(
      /that reached us/i,
      // Longer than the default five seconds. These four specs make a real
      // round trip through the route and into Mongo, and on a loaded machine
      // webkit was still showing "Sending..." when the assertion gave up - a
      // slow test, not a broken one, and it failed on a different spec each
      // time depending on scheduling.
      { timeout: 20_000 },
    );

    const stored = await withDb((db) =>
      db.collection("leads").findOne({ email }),
    );

    expect(stored, `no lead stored for ${email} in ${TEST_DB}`).not.toBeNull();
    expect(stored?.heardFrom).toBe("Other");
    expect(stored?.heardFromOther).toBe("Saw your van at the lumber yard");
  });

  /**
   * Posted at the api rather than through the form, because the form unmounts
   * the note when the answer changes and so can never produce this. Anything
   * posting directly still can, and a note filed under an answer it does not
   * belong to is worse than no note.
   */
  test("a note is dropped unless the answer is Other", async ({ request }) => {
    const email = uniqueEmail("heard-orphan");

    const response = await request.post("/api/leads", {
      data: {
        name: "Orphaned Note",
        email,
        path: "grow",
        message: "Changed my mind about the answer but the note tagged along.",
        heardFrom: "Google",
        heardFromOther: "typed before switching the dropdown",
      },
    });
    expect(response.status()).toBe(200);

    const stored = await withDb((db) =>
      db.collection("leads").findOne({ email }),
    );

    expect(stored?.heardFrom).toBe("Google");
    expect(stored).not.toHaveProperty("heardFromOther");
  });

  test("spam is turned away", async ({ request }) => {
    const email = uniqueEmail("spam");

    // Fills the honeypot, which no person can see or reach by tabbing.
    const response = await request.post("/api/leads", {
      data: {
        name: "Cheap SEO Services",
        email,
        path: "grow",
        message: "Boost your ranking today, click here for a free audit.",
        website: "http://link-farm.example",
      },
    });

    // A bot is told it succeeded. Telling it otherwise only teaches whoever
    // wrote it to try something else.
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ ok: true });

    const stored = await withDb((db) =>
      db.collection("leads").findOne({ email }),
    );
    expect(stored, "honeypot submission reached the database").toBeNull();
  });

  test("a lead is never falsely reported as emailed", async ({ request }) => {
    const email = uniqueEmail("honesty");

    // The test server runs with no RESEND_API_KEY on purpose, so no
    // confirmation can be sent. The response must say so rather than promise
    // the visitor an email that will never arrive.
    const response = await request.post("/api/leads", {
      data: {
        name: "Priya Raman",
        email,
        path: "platform",
        message: "We have a customer portal that nobody can use on a phone.",
      },
    });

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(body.confirmationSent).toBe(false);

    // Stored anyway. A notification failure must never lose the lead.
    const stored = await withDb((db) =>
      db.collection("leads").findOne({ email }),
    );
    expect(
      stored,
      "lead was dropped when email could not be sent",
    ).not.toBeNull();
  });

  /**
   * GoodToLoad's "Want us to fix it?" link carries from=goodtoload, which is
   * how a data health check enquiry from the tool is told apart from one that
   * found the service page on this site. Only names on the list count.
   */
  test("an enquiry from a GoodToLoad link records where it came from", async ({
    page,
    context,
  }) => {
    const send = async (page: Page, from: string, label: string) => {
      const email = uniqueEmail(label);
      await page.goto(`/contact?service=data-health-check&from=${from}#quote`);
      await page.locator("#name").fill("Ruth Okafor");
      await page.locator("#email").fill(email);
      await page.getByRole("button", { name: /send it/i }).click();
      await expect(page.getByRole("status")).toContainText(/that reached us/i, {
        timeout: 20_000,
      });
      return withDb((db) => db.collection("leads").findOne({ email }));
    };

    expect((await send(page, "goodtoload", "from-gtl"))?.source).toBe(
      "goodtoload",
    );
    // GoodToFind's report buttons carry from=goodtofind the same way.
    const fromGtf = await context.newPage();
    expect((await send(fromGtf, "goodtofind", "from-gtf"))?.source).toBe(
      "goodtofind",
    );
    // A made-up value is ignored rather than stored. A new tab, because the
    // first one now remembers that its visit began at GoodToLoad.
    const fresh = await context.newPage();
    expect((await send(fresh, "anything-else", "from-other"))?.source).toBe(
      "contact-page",
    );
  });

  /**
   * GoodToLoad's "How it works" link lands on the service page, not the form.
   * The tag is remembered for the tab, so the enquiry still says where the
   * visit began after the visitor has read the page and clicked through.
   */
  test("a GoodToLoad visitor who reads the service page first is still counted", async ({
    page,
  }) => {
    const email = uniqueEmail("from-gtl-page");
    await page.goto("/services/data-health-check?from=goodtoload");
    await page
      .getByRole("link", { name: /Get your fixed quote/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/contact\?service=data-health-check/);
    // The tag is not in this address. Only the tab's memory carries it.
    expect(page.url()).not.toContain("from=");

    await page.locator("#name").fill("Ruth Okafor");
    await page.locator("#email").fill(email);
    await page.getByRole("button", { name: /send it/i }).click();
    await expect(page.getByRole("status")).toContainText(/that reached us/i, {
      timeout: 20_000,
    });

    const stored = await withDb((db) =>
      db.collection("leads").findOne({ email }),
    );
    expect(stored?.source).toBe("goodtoload");
  });
});
