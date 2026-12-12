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
  PATH_OPTIONS,
  validateLead,
  type FieldErrors,
  type LeadInput,
} from "@/lib/leads";
import { arrivedFrom } from "@/lib/arrival";
import { localizedHref, type Locale } from "@/lib/i18n";
import { servicePl } from "@/lib/pl";
import { formWords } from "@/lib/pl-contact";
import { quoteTarget } from "@/lib/quote";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "border-rule bg-surface text-ink focus:border-ink w-full border px-3 py-2.5 text-base transition-colors duration-200 outline-none";

/**
 * The quote form.
 *
 * Validates on the client for instant feedback and again on the server, which
 * is the copy that actually enforces anything. On failure it always offers the
 * email address - a form that cannot submit must never be a dead end.
 */
export function LeadForm({
  source,
  locale = "en",
}: {
  source?: string;
  locale?: Locale;
}) {
  const w = formWords[locale];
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
    const name = locale === "pl" ? servicePl(target.name).name : target.name;
    setQuoteFor(name);
    const path = form.elements.namedItem("path") as HTMLSelectElement | null;
    if (path) path.value = target.path;
    const message = form.elements.namedItem(
      "message",
    ) as HTMLTextAreaElement | null;
    if (message && !message.value) {
      message.value = w.prefill(name);
    }
  }, [locale, w]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // A link from one of our own sites said where this visit began
    // (?from=goodtoload), on this page or an earlier one in the same tab.
    // Only names on the list count, so a made-up value in a link cannot write
    // whatever it likes into the lead.
    const linkedFrom = arrivedFrom(window.location.search);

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
      locale,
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
      setMessage(payload.message ?? w.serverError);
    } catch {
      setStatus("error");
      setMessage(w.networkError);
    }
  }

  if (status === "sent") {
    return (
      <div
        className="border-grow bg-grow-soft border-l-2 p-6"
        role="status"
        aria-live="polite"
      >
        <h3 className="text-2xl">{w.sentTitle}</h3>
        <p className="text-ink-2 mt-3 max-w-[46ch]">
          {confirmed ? w.sentConfirmed : w.sentSaved}
        </p>
        <p className="text-muted mt-4 text-sm">
          {confirmed ? w.nothingArrived : w.wantInWriting} {w.emailWord}{" "}
          <a href={`mailto:${site.email}`} className="text-grow font-semibold">
            {site.email}
          </a>
          {w.afterEmail}
          {w.samePlace}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5">
      {quoteFor && (
        <p className="border-grow bg-grow-soft text-ink border-l-2 px-4 py-3 text-sm">
          <span className="label text-grow mr-2">{w.quoteFor}</span>
          {quoteFor}. {w.quoteForBody}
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
        <Field w={w} label={w.name} name="name" error={errors.name} required>
          <input id="name" name="name" className={field} autoComplete="name" />
        </Field>

        <Field w={w} label={w.email} name="email" error={errors.email} required>
          <input
            id="email"
            name="email"
            type="email"
            className={field}
            autoComplete="email"
          />
        </Field>

        <Field w={w} label={w.phone} name="phone" error={errors.phone} optional>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={field}
            autoComplete="tel"
          />
        </Field>

        <Field
          w={w}
          label={w.business}
          name="business"
          error={errors.business}
          optional
        >
          <input id="business" name="business" className={field} />
        </Field>
      </div>

      <Field w={w} label={w.path} name="path" error={errors.path}>
        <select id="path" name="path" className={field} defaultValue="not sure">
          {PATH_OPTIONS.map((value) => (
            <option key={value} value={value}>
              {w.paths[value]}
            </option>
          ))}
        </select>
      </Field>

      <Field w={w} label={w.budget} name="budget" optional>
        <select id="budget" name="budget" className={field} defaultValue="">
          <option value="">{w.preferNot}</option>
          {BUDGET_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {w.budgets[option]}
            </option>
          ))}
        </select>
      </Field>

      <Field w={w} label={w.heard} name="heardFrom" optional>
        <select
          id="heardFrom"
          name="heardFrom"
          className={field}
          value={heardFrom}
          onChange={(e) => setHeardFrom(e.target.value)}
        >
          <option value="">{w.preferNot}</option>
          {HEARD_FROM_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {w.heardFrom[option]}
            </option>
          ))}
        </select>
      </Field>

      {/* Revealed rather than always present. An empty box sitting under every
          answer adds weight to a form that is already long, and this one is
          wanted by a minority of people. */}
      {heardFrom === "Other" && (
        <Field
          w={w}
          label={w.heardOther}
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
            placeholder={w.heardOtherPlaceholder}
          />
        </Field>
      )}

      <Field
        w={w}
        label={w.message}
        name="message"
        error={errors.message}
        required
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`${field} resize-y`}
          placeholder={w.messagePlaceholder}
        />
      </Field>

      {status === "error" && message && (
        <div
          className="border-fail text-ink border-l-2 py-2 pl-4 text-sm"
          role="alert"
        >
          {message} {w.emailUs}{" "}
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
          {status === "sending" ? w.sending : w.send}
        </button>
        <p className="text-muted text-sm">
          {w.noNewsletter}{" "}
          <Link
            href={localizedHref("/privacy", locale)}
            className="hover:text-ink underline"
          >
            {w.privacyLink}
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
  w,
  label,
  name,
  error,
  required,
  optional,
  children,
}: {
  w: { required: string; optional: string };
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
        {required && <span className="text-grow">{w.required}</span>}
        {optional && <span className="text-muted">{w.optional}</span>}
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
