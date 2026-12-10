import { NextResponse } from "next/server";

import { ensureIndexes, getDb, isDatabaseConfigured } from "@/lib/db";
import { notifyOwnerOfSignup } from "@/lib/notify";
import { overRateLimit } from "@/lib/rate-limit";
import {
  SIGNUP_LISTS,
  allowedOrigin,
  originMayUse,
  signupError,
  type SignupInput,
  type SignupList,
  type StoredSignup,
} from "@/lib/signups";

/**
 * "Tell me when it is ready" signups from our other sites (see
 * src/lib/signups.ts). Cross-origin on purpose: the box lives on
 * goodtoload.com, and the addresses belong with every other enquiry, here.
 *
 * Only the address is sent and kept. No confirmation email goes out: an
 * address typed into a box is not proof the person owns it, and mailing it
 * would let anyone use this form to send our mail to strangers.
 */

function corsHeaders(origin: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

// A function, not a shared constant: a response body can only be sent once.
const refused = () =>
  NextResponse.json(
    { ok: false, message: "Signups are only accepted from our own sites." },
    { status: 403 },
  );

export async function OPTIONS(request: Request) {
  const origin = allowedOrigin(request.headers.get("origin"));
  if (!origin) return refused();
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(request: Request) {
  const origin = allowedOrigin(request.headers.get("origin"));
  if (!origin) return refused();
  const headers = corsHeaders(origin);
  const reply = (body: object, status = 200) =>
    NextResponse.json(body, { status, headers });

  let body: Partial<SignupInput>;
  try {
    body = await request.json();
  } catch {
    return reply(
      { ok: false, message: "That request could not be read." },
      400,
    );
  }

  // Bots get a success response, as on the contact form.
  if ((body.website ?? "").trim()) return reply({ ok: true });

  const problem = signupError(body);
  if (problem) return reply({ ok: false, message: problem }, 422);
  const list = body.list as SignupList;
  if (!originMayUse(origin, list)) {
    return NextResponse.json(
      { ok: false, message: "That list is not open to this site." },
      { status: 403, headers },
    );
  }

  if (!isDatabaseConfigured()) {
    console.error(
      "[notify-me] MONGODB_URI is not set - cannot keep the signup",
    );
    return reply(
      {
        ok: false,
        message: "That did not save just now. Please try again later.",
      },
      503,
    );
  }

  if (await overRateLimit(request, "notify-me")) {
    return reply(
      { ok: false, message: "That is a few in a short time. Give it an hour." },
      429,
    );
  }

  const signup: StoredSignup = {
    list,
    email: (body.email ?? "").trim().toLowerCase(),
    signedUpAt: new Date(),
  };

  let isNew: boolean;
  let total: number;
  try {
    await ensureIndexes();
    const signups = (await getDb()).collection<StoredSignup>("signups");
    // Once per address per list, so the count means people, not keypresses.
    try {
      const result = await signups.updateOne(
        { list: signup.list, email: signup.email },
        { $setOnInsert: signup },
        { upsert: true },
      );
      isNew = result.upsertedCount === 1;
    } catch (error) {
      // The same address sent twice at once: the unique index let one in and
      // refused the other, which is a repeat, not a failure.
      if ((error as { code?: number }).code !== 11000) throw error;
      isNew = false;
    }
    total = await signups.countDocuments({ list });
  } catch (error) {
    console.error("[notify-me] could not store the signup", error);
    return reply(
      {
        ok: false,
        message: "That did not save just now. Please try again later.",
      },
      503,
    );
  }

  // Saved. From here nothing may become an error for the visitor. The same
  // answer goes back for a repeat, so the box never says who is already on it.
  if (isNew) {
    await notifyOwnerOfSignup(signup, SIGNUP_LISTS[list].label, total).catch(
      () => false,
    );
  }
  return reply({ ok: true });
}
