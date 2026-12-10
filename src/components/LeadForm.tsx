"use client";

import Link from "next/link";
import {
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  BUDGET_OPTIONS,
  hasErrors,
  HEARD_FROM_OPTIONS,
  validateLead,
  type FieldErrors,
  type LeadInput,
} from "@/lib/leads";
import { quoteTarget } from "@/lib/quote";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const PATHS = [
  { value: "grow", label: "A website and getting found" },
  { value: "platform", label: "An application, portal or testing" },
  { value: "not sure", label: "Not sure yet" },
] as const;

const field =
  "border-rule bg-surface text-ink focus:border-ink w-full border px-3 py-2.5 text-base transition-colors duration-200 outline-none";

/** Our other sites whose links say where a visitor came from. */
export const LINKED_FROM = ["goodtoload"] as const;

/**
 * The quote form.
 *
 * Validates on the client for instant feedback and again on the server, which
 * is the copy that actually enforces anything. On failure it always offers the
 * email address - a form that cannot submit must never be a dead end.
 */
export function LeadForm({ source }: { source?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  // Only so the "Other" box can appear when it is wanted. The value that gets
  // submitted is read off the form like every other field.
  const [heardFrom, setHeardFrom] = useState("");
  // Whether the confirmation email actually sent. The panel used to promise
  // one unconditionally, which is a lie on any day the mail provider is down
  // or the sending domain is not verified yet.
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  // Set when the visitor arrived from a "Get a quote" link (?service=...), so
  // the form opens already saying what the enquiry is about.
  const [quoteFor, setQuoteFor] = useState<string | null>(null);

  useEffect(() => {
    const target = quoteTarget(
      new URLSearchParams(window.location.search).get("service"),
    );
    const form = formRef.current;
    if (!target || !form) return;
    setQuoteFor(target.name);
    const path = form.elements.namedItem("path") as HTMLSelectElement | null;
    if (path) path.value = target.path;
    const message = form.elements.namedItem(
      "message",
    ) as HTMLTextAreaElement | null;
    if (message && !message.value) {
      message.value = `I would like a quote for: ${target.name}.\n\n`;
    }
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // A link from one of our own sites says where it came from
    // (?from=goodtoload). Only names on the list count, so a made-up value in
    // a link cannot write whatever it likes into the lead.
    const from = new URLSearchParams(window.location.search).get("from");
    const linkedFrom = (LINKED_FROM as readonly string[]).includes(from ?? "")
      ? from
      : null;

    const input: Partial<LeadInput> = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      business: String(data.get("business") ?? ""),
      path: data.get("path") as LeadInput["path"],
      budget: (data.get("budget") as LeadInput["budget"]) || undefined,
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
      source: linkedFrom ?? source,
      heardFrom: (data.get("heardFrom") as LeadInput["heardFrom"]) || undefined,
      heardFromOther: String(data.get("heardFromOther") ?? ""),
    };

    const clientErrors = validateLead(input);
    if (hasErrors(clientErrors)) {
      setErrors(clientErrors);
      setStatus("idle");
      // Move focus to the first problem rather than leaving it to be hunted.
      const firstKey = Object.keys(clientErrors)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstKey}"]`)
        ?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    setMessage(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const payload = await res.json().catch(() => ({}));

      if (res.ok && payload.ok) {
        setConfirmed(Boolean(payload.confirmationSent));
        setStatus("sent");
        return;
      }

      if (payload.errors) {
        setErrors(payload.errors);
        setStatus("idle");
        return;
      }

      setStatus("error");
      setMessage(payload.message ?? "Something went wrong at our end.");
    } catch {
      setStatus("error");
      setMessage("We could not reach the server. Your connection, or ours.");
    }
  }

  if (status === "sent") {
    return (
      <div
        className="border-grow bg-grow-soft border-l-2 p-6"
        role="status"
        aria-live="polite"
      >
        <h3 className="text-2xl">That reached us.</h3>
        <p className="text-ink-2 mt-3 max-w-[46ch]">
          {confirmed
            ? "A confirmation is on its way to your inbox. You will get a real reply from a person, usually within one business day."
            : "Your message is saved and we have it. You will get a real reply from a person, usually within one business day."}
        </p>
        <p className="text-muted mt-4 text-sm">
          {confirmed
            ? "Nothing arrived?"
            : "Want it in writing at your end too?"}{" "}
          Email{" "}
          <a href={`mailto:${site.email}`} className="text-grow font-semibold">
            {site.email}
          </a>{" "}
          and it comes straight to the same place.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5">
      {quoteFor && (
        <p className="border-grow bg-grow-soft text-ink border-l-2 px-4 py-3 text-sm">
          <span className="label text-grow mr-2">Quote for</span>
          {quoteFor}. Add a few lines below and you will have a fixed price
          within one business day.
        </p>
      )}

      {/* Honeypot. Hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" error={errors.name} required>
          <input id="name" name="name" className={field} autoComplete="name" />
        </Field>

        <Field label="Email" name="email" error={errors.email} required>
          <input
            id="email"
            name="email"
            type="email"
            className={field}
            autoComplete="email"
          />
        </Field>

        <Field label="Phone" name="phone" error={errors.phone} optional>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={field}
            autoComplete="tel"
          />
        </Field>

        <Field
          label="Business name"
          name="business"
          error={errors.business}
          optional
        >
          <input id="business" name="business" className={field} />
        </Field>
      </div>

      <Field label="What do you need?" name="path" error={errors.path}>
        <select id="path" name="path" className={field} defaultValue="not sure">
          {PATHS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Budget in mind" name="budget" optional>
        <select id="budget" name="budget" className={field} defaultValue="">
          <option value="">Prefer not to say</option>
          {BUDGET_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field label="How did you hear about us?" name="heardFrom" optional>
        <select
          id="heardFrom"
          name="heardFrom"
          className={field}
          value={heardFrom}
          onChange={(e) => setHeardFrom(e.target.value)}
        >
          <option value="">Prefer not to say</option>
          {HEARD_FROM_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      {/* Revealed rather than always present. An empty box sitting under every
          answer adds weight to a form that is already long, and this one is
          wanted by a minority of people. */}
      {heardFrom === "Other" && (
        <Field
          label="Where did you find us?"
          name="heardFromOther"
          error={errors.heardFromOther}
          optional
        >
          <input
            id="heardFromOther"
            name="heardFromOther"
            type="text"
            className={field}
            maxLength={120}
            placeholder="A neighbour, a sign, somewhere else"
          />
        </Field>
      )}

      <Field
        label="About the project"
        name="message"
        error={errors.message}
        required
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`${field} resize-y`}
          placeholder="What you do, what you want to happen that is not happening now, and roughly when you would like it live."
        />
      </Field>

      {status === "error" && message && (
        <div
          className="border-fail text-ink border-l-2 py-2 pl-4 text-sm"
          role="alert"
        >
          {message} You can always email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline">
            {site.email}
          </a>
          .
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-grow text-grow-ink px-7 py-3.5 text-sm font-bold transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send it →"}
        </button>
        <p className="text-muted text-sm">
          No newsletter, no CRM sequence. Just a reply. See{" "}
          <Link href="/privacy" className="hover:text-ink underline">
            what we do with it
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

/**
 * Wraps one control with its label and error.
 *
 * The control is cloned so the accessibility wiring lives here rather than
 * being repeated, and forgotten, at every call site. Three attributes matter:
 *
 *   aria-invalid      marks the control itself as wrong. role="alert" on the
 *                     message announces it once when it appears, but someone
 *                     tabbing back to the field afterwards gets nothing from
 *                     it - this is what tells them they are on a bad field.
 *   aria-describedby  ties the message to the control, so the field reads out
 *                     as "Email, invalid, that does not look like an email
 *                     address" rather than as an error floating nearby.
 *   aria-required     the visible "required" is a coloured word next to the
 *                     label and carries no meaning for a screen reader. The
 *                     native required attribute is deliberately not used:
 *                     it would hand validation to the browser and lose the
 *                     wording, which is the same wording the server returns.
 */
function Field({
  label,
  name,
  error,
  required,
  optional,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  const errorId = `${name}-error`;

  const control = isValidElement(children)
    ? cloneElement(children as React.ReactElement<Record<string, unknown>>, {
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
        "aria-required": required ? true : undefined,
      })
    : children;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={name} className="label text-muted flex gap-2">
        {label}
        {required && <span className="text-grow">required</span>}
        {optional && <span className="text-muted">optional</span>}
      </label>
      {control}
      {error && (
        <p id={errorId} className="text-fail text-sm" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
