import { looksLikeEmail } from "@/lib/leads";

/**
 * "Tell me when it is ready" signups, collected on our other sites.
 *
 * Each list is one question we are asking the market - would people pay for
 * this? - so a signup is a count as much as a contact. That shapes the rules:
 * an address is stored once per list however often it is typed, so the count
 * stays honest, and nothing but the address and the time is kept.
 *
 * A list names the sites allowed to post to it. The browser enforces that
 * through CORS, and the route refuses any other origin outright, so another
 * site cannot quietly fill a list in.
 */

export const SIGNUP_LISTS = {
  "goodtoload-alerts": {
    label: "GoodToLoad automatic checks and alerts",
    origins: ["https://goodtoload.com"],
  },
} as const;

export type SignupList = keyof typeof SIGNUP_LISTS;

/**
 * GoodToLoad's dev server, so the box can be tried against `next dev`.
 * Never in production: `next start` and Vercel both run as production.
 */
const DEV_ORIGINS = ["http://localhost:5176"];

export function isSignupList(value: unknown): value is SignupList {
  return typeof value === "string" && value in SIGNUP_LISTS;
}

/** Every origin some list accepts. Used to answer the CORS preflight. */
export function allowedOrigin(origin: string | null): string | null {
  if (!origin) return null;
  const all: string[] = Object.values(SIGNUP_LISTS).flatMap((l) => [
    ...l.origins,
  ]);
  if (process.env.NODE_ENV !== "production") all.push(...DEV_ORIGINS);
  return all.includes(origin) ? origin : null;
}

/** Whether this origin may post to this particular list. */
export function originMayUse(origin: string | null, list: SignupList): boolean {
  if (!origin) return false;
  if (process.env.NODE_ENV !== "production" && DEV_ORIGINS.includes(origin)) {
    return true;
  }
  return (SIGNUP_LISTS[list].origins as readonly string[]).includes(origin);
}

export interface SignupInput {
  email: string;
  list: string;
  /** Honeypot, as on the contact form. Anything here is a bot. */
  website?: string;
}

export function signupError(input: Partial<SignupInput>): string | null {
  if (!isSignupList(input.list)) return "That list does not exist.";
  const email = (input.email ?? "").trim();
  if (!email) return "Type the email address to tell.";
  if (!looksLikeEmail(email))
    return "That does not look like an email address.";
  return null;
}

export interface StoredSignup {
  list: SignupList;
  /** Lower-cased, so the same person typing it twice counts once. */
  email: string;
  signedUpAt: Date;
}
