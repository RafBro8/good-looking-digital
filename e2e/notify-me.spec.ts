import { expect, test } from "@playwright/test";

import { TEST_DB, uniqueEmail, withDb } from "./support/db";

/**
 * The "tell me when it is ready" box on goodtoload.com posts here. The list is
 * a count of interest, so these check the two things that keep the count
 * honest: one row per person, and only our own site able to add to it.
 *
 * Called as goodtoload.com would call it, with its Origin header, through the
 * API rather than a page: the box itself lives in the other repository, which
 * tests it against a stand-in for this route.
 */

const GOODTOLOAD = "https://goodtoload.com";
const LIST = "goodtoload-alerts";

test.describe("notify-me signups", () => {
  test.beforeEach(async () => {
    await withDb((db) => db.collection("rate_limits").deleteMany({}));
  });

  test("a GoodToLoad signup is kept once, and only from goodtoload.com", async ({
    request,
  }) => {
    const email = uniqueEmail("notify");
    const from = (origin?: string) => ({
      headers: (origin ? { Origin: origin } : {}) as Record<string, string>,
    });

    // The browser asks first, and is told goodtoload.com may post.
    const preflight = await request.fetch("/api/notify-me", {
      method: "OPTIONS",
      ...from(GOODTOLOAD),
    });
    expect(preflight.status()).toBe(204);
    expect(preflight.headers()["access-control-allow-origin"]).toBe(GOODTOLOAD);

    // Any other site, or no site at all, is turned away before anything is read.
    for (const origin of ["https://example.com", undefined]) {
      const refused = await request.post("/api/notify-me", {
        ...from(origin),
        data: { email, list: LIST },
      });
      expect(refused.status(), `origin ${origin ?? "(none)"}`).toBe(403);
    }

    // A bad address is explained; a list that does not exist is refused.
    const bad = await request.post("/api/notify-me", {
      ...from(GOODTOLOAD),
      data: { email: "not-an-address", list: LIST },
    });
    expect(bad.status()).toBe(422);
    expect((await bad.json()).message).toMatch(/does not look like an email/);
    expect(
      (
        await request.post("/api/notify-me", {
          ...from(GOODTOLOAD),
          data: { email, list: "some-other-list" },
        })
      ).status(),
    ).toBe(422);

    // The real thing, twice, the second time typed differently.
    for (const typed of [email, email.toUpperCase()]) {
      const ok = await request.post("/api/notify-me", {
        ...from(GOODTOLOAD),
        data: { email: typed, list: LIST },
      });
      expect(ok.status()).toBe(200);
      expect(ok.headers()["access-control-allow-origin"]).toBe(GOODTOLOAD);
      expect(await ok.json()).toEqual({ ok: true });
    }

    const stored = await withDb((db) =>
      db.collection("signups").find({ email }).toArray(),
    );
    expect(stored, `signups for ${email} in ${TEST_DB}`).toHaveLength(1);
    // The address and the time, and nothing else.
    expect(Object.keys(stored[0]).sort()).toEqual([
      "_id",
      "email",
      "list",
      "signedUpAt",
    ]);
    expect(stored[0].list).toBe(LIST);
  });
});
