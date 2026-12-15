"use client";

import Link from "next/link";
import { cloneElement, isValidElement, useRef, useState } from "react";

import {
  CONSENT_DISCLOSURE,
  CONSENT_DISCLOSURE_PL,
  CONSENT_LABEL,
  CONSENT_LABEL_PL,
  hasConsentErrors,
  validateConsent,
  type ConsentErrors,
  type ConsentInput,
} from "@/lib/consent";
import { localizedHref, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The form's own words. Not the consent: the label and disclosure beside the
 * box are the registered English in every language, and the Polish page adds
 * its translation underneath (consent.ts).
 */
const formWords = {
  en: {
    name: "Your name",
    business: "Business name",
    phone: "Mobile number for the alerts",
    required: "required",
    optional: "optional",
    consentLegend: "Your consent",
    consentTag: "optional" as string | null,
    consentNote: null as string | null,
    englishNote: null as string | null,
    inPolish: null as string | null,
    terms: "Terms of Service",
    and: " and ",
    privacy: "Privacy Policy",
    send: "Turn the alerts on",
    sending: "Saving...",
    checked: "Nothing is sent to your phone until a person has checked this.",
    sentTitle: "Recorded.",
    sentBody:
      "We have your number and a copy of exactly what you agreed to. A person checks it against your account before the alerts start, so give it a day rather than expecting a test message now.",
    changed:
      "Changed your mind in the meantime? Reply STOP to any message, or email",
    changedEnd: "and it is off.",
    failed: "Something went wrong at our end.",
    unreachable: "We could not reach the server. Your connection, or ours.",
    alwaysEmail: "You can always email",
  },
  pl: {
    name: "Imię i nazwisko",
    business: "Nazwa firmy",
    phone: "Numer komórkowy do powiadomień",
    required: "wymagane",
    optional: "opcjonalne",
    consentLegend: "Twoja zgoda",
    // "opcjonalne" beside the one box the service needs read oddly in Polish,
    // so the Polish form says it in a sentence instead.
    consentTag: null,
    consentNote:
      "Powiadomienia są dobrowolne. Aby je włączyć, zaznacz pole zgody.",
    englishNote:
      "Zgoda jest po angielsku, bo w tym brzmieniu program jest zarejestrowany u operatorów komórkowych i to ją zapisujemy. Pod spodem jest tłumaczenie.",
    inPolish: "Po polsku",
    terms: "Regulamin",
    and: " i ",
    privacy: "Polityka prywatności",
    send: "Włącz powiadomienia",
    sending: "Zapisywanie...",
    checked:
      "Nic nie zostanie wysłane na Twój telefon, dopóki człowiek tego nie sprawdzi.",
    sentTitle: "Zapisane.",
    sentBody:
      "Mamy Twój numer i kopię dokładnie tego, na co się zgodzono. Zanim powiadomienia ruszą, ktoś sprawdzi to z Twoim kontem, więc daj nam dzień i nie czekaj od razu na testowego SMS-a.",
    changed:
      "Zmiana zdania w międzyczasie? Odpowiedz STOP na dowolną wiadomość albo napisz na",
    changedEnd: "i wyłączymy je.",
    failed: "Coś poszło nie tak po naszej stronie.",
    unreachable:
      "Nie udało się połączyć z serwerem. Twoje połączenie albo nasze.",
    alwaysEmail: "Zawsze możesz napisać na",
  },
} satisfies Record<Locale, Record<string, string | null>>;

const field =
  "border-rule bg-surface text-ink focus:border-ink w-full border px-3 py-2.5 text-base transition-colors duration-200 outline-none";

/**
 * The text alert opt-in form.
 *
 * Three things about it are requirements rather than choices, and each one is
 * the reason a carrier rejected the first version of this programme:
 *
 *   the box starts unchecked, with no defaultChecked and no prefill from
 *   anywhere. A preselected consent box is named explicitly as a rejection
 *   cause.
 *
 *   the disclosure is rendered from the same constant the API stores, so the
 *   record and the screen cannot drift apart.
 *
 *   the box is the only field allowed to block submission, and the page says
 *   plainly that not filling this in costs the client nothing. Consent has to
 *   be refusable to be consent.
 */
export function SmsOptInForm({ locale = "en" }: { locale?: Locale }) {
  const w = formWords[locale];
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ConsentErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const input: Partial<ConsentInput> = {
      name: String(data.get("name") ?? ""),
      business: String(data.get("business") ?? ""),
      phone: String(data.get("phone") ?? ""),
      consent: data.get("consent") === "yes",
      website: String(data.get("website") ?? ""),
      ...(locale === "pl" ? { locale } : {}),
    };

    const clientErrors = validateConsent(input);
    if (hasConsentErrors(clientErrors)) {
      setErrors(clientErrors);
      setStatus("idle");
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
      const res = await fetch("/api/text-alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const payload = await res.json().catch(() => ({}));

      if (res.ok && payload.ok) {
        setStatus("sent");
        return;
      }

      if (payload.errors) {
        setErrors(payload.errors);
        setStatus("idle");
        return;
      }

      setStatus("error");
      setMessage(payload.message ?? w.failed);
    } catch {
      setStatus("error");
      setMessage(w.unreachable);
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
        <p className="text-ink-2 mt-3 max-w-[48ch]">{w.sentBody}</p>
        <p className="text-muted mt-4 text-sm">
          {w.changed}{" "}
          <a href={`mailto:${site.email}`} className="text-grow font-semibold">
            {site.email}
          </a>{" "}
          {w.changedEnd}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5">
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
        <Field label={w.name} w={w} name="name" error={errors.name} required>
          <input id="name" name="name" className={field} autoComplete="name" />
        </Field>

        <Field
          label={w.business}
          w={w}
          name="business"
          error={errors.business}
          optional
        >
          <input id="business" name="business" className={field} />
        </Field>
      </div>

      <Field label={w.phone} w={w} name="phone" error={errors.phone} required>
        <input
          id="phone"
          name="phone"
          type="tel"
          className={field}
          autoComplete="tel"
          placeholder="708 555 0123"
        />
      </Field>

      {/* The consent itself. Unchecked, unprefilled, and sitting above the
          disclosure it refers to rather than below it, so nobody ticks a box
          whose terms are further down the page than the button. */}
      <fieldset className="border-rule-strong mt-2 border-l-2 pl-5">
        <legend className="label text-muted">
          {w.consentLegend}
          {w.consentTag && (
            <span className="text-muted ml-2">{w.consentTag}</span>
          )}
        </legend>

        {w.consentNote && (
          <p className="text-ink mt-3 max-w-[62ch] text-sm font-semibold">
            {w.consentNote}
          </p>
        )}

        {w.englishNote && (
          <p className="text-muted mt-3 max-w-[62ch] text-sm">
            {w.englishNote}
          </p>
        )}

        <label
          htmlFor="consent"
          className="mt-3 flex cursor-pointer items-start gap-3"
        >
          <input
            id="consent"
            name="consent"
            type="checkbox"
            value="yes"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="accent-grow mt-1 h-5 w-5 shrink-0"
          />
          <span lang="en" className="text-ink text-base font-semibold">
            {CONSENT_LABEL}
          </span>
        </label>
        {w.inPolish && (
          <p className="text-muted mt-1 pl-8 text-sm">
            {w.inPolish}: {CONSENT_LABEL_PL}
          </p>
        )}

        {errors.consent && (
          <p id="consent-error" className="text-fail mt-2 text-sm" role="alert">
            {errors.consent}
          </p>
        )}

        <p
          lang="en"
          className="text-ink-2 mt-4 max-w-[62ch] text-sm leading-relaxed"
        >
          {CONSENT_DISCLOSURE}
        </p>
        {w.inPolish && (
          <p className="text-muted mt-3 max-w-[62ch] text-sm leading-relaxed">
            {w.inPolish}: {CONSENT_DISCLOSURE_PL}
          </p>
        )}

        <p className="text-muted mt-3 text-sm">
          <Link
            href={localizedHref("/terms", locale)}
            className="hover:text-ink underline"
          >
            {w.terms}
          </Link>
          {w.and}
          <Link
            href={localizedHref("/privacy", locale)}
            className="hover:text-ink underline"
          >
            {w.privacy}
          </Link>
          .
        </p>
      </fieldset>

      {status === "error" && message && (
        <div
          className="border-fail text-ink border-l-2 py-2 pl-4 text-sm"
          role="alert"
        >
          {message} {w.alwaysEmail}{" "}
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
        <p className="text-muted text-sm">{w.checked}</p>
      </div>
    </form>
  );
}

/**
 * Wraps one control with its label and error. Same wiring as the lead form:
 * aria-invalid marks the control, aria-describedby ties the message to it,
 * and aria-required states the fact without handing validation to the browser
 * and losing our wording.
 *
 * The consent checkbox does not use this. It sits inside its own label, which
 * cloneElement here cannot reach, so it carries the three attributes itself.
 */
function Field({
  label,
  w,
  name,
  error,
  required,
  optional,
  children,
}: {
  label: string;
  w: { required: string; optional: string };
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
