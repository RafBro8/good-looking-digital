import Link from "next/link";

import { Container, Eyebrow, Section } from "@/components/ui";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmsOptInForm } from "@/components/SmsOptInForm";
import { TranslationNote } from "@/components/TranslationNote";
import { polishMetadata } from "@/lib/pl-meta";
import { site } from "@/lib/site";

export const metadata = polishMetadata({
  englishPath: "/text-alerts",
  title: "Włącz powiadomienia SMS",
  description:
    "Opcjonalne powiadomienia SMS dla klientów Good Looking Digital: wiadomość na telefon za każdym razem, gdy ktoś wyśle zapytanie przez Twoją stronę. Nie są warunkiem żadnej usługi i możesz je wyłączyć w każdej chwili.",
});

/**
 * The text alert opt-in in Polish.
 *
 * /text-alerts is the page the A2P campaign names as its proof of consent, so
 * it is left exactly as it was. This one explains the programme in Polish,
 * but the box is still ticked against the registered English wording, shown
 * word for word with a translation under it (SmsOptInForm). The texts
 * themselves stay English, and the page says so.
 *
 * Everything a reviewer looks for on the English page is here too: who sends
 * what and how often, an unticked box, the rates line and STOP, consent not a
 * condition of purchase, and links to the privacy policy and the terms.
 */

const programme = [
  {
    term: "Kto je wysyła",
    detail: `Good Looking Digital LLC, Mokena, Illinois. Każda wiadomość przychodzi z numeru ${site.smsFrom} i tylko z niego. Warto od razu zapisać go w kontaktach, bo inaczej pierwsza przyjdzie z nieznanego numeru.`,
  },
  {
    term: "Co zawierają",
    detail:
      "Informację, że na Twojej stronie pojawiło się zapytanie: od kogo, jak się z tą osobą skontaktować i kilka słów z tego, co napisała. Pełna wiadomość jest w e-mailu, tak jak dotąd. Same SMS-y są po angielsku.",
  },
  {
    term: "Jak często",
    detail:
      "Jedna wiadomość na każde zapytanie. W większości firm to kilka tygodniowo. Bez harmonogramu, bez zestawień i bez jakiegokolwiek marketingu w tym programie.",
  },
  {
    term: "Ile to kosztuje",
    detail:
      "Nic z naszej strony. Częstotliwość wiadomości jest różna. Twój operator może naliczyć opłaty za wiadomości i transmisję danych.",
  },
  {
    term: "Jak je wyłączyć",
    detail:
      "Odpowiedz STOP na dowolną wiadomość, a natychmiast przestaną przychodzić. Odpowiedz HELP, żeby dostać nasze dane kontaktowe. Albo po prostu napisz do nas e-mail - to działa tak samo.",
  },
  {
    term: "Kto nigdy nie dostaje SMS-ów",
    detail:
      "Osoby, które wypełniają formularze na Twojej stronie. Nie są w tym programie i nigdy nie będą. Powiadomienia trafiają do Ciebie o nich, a nie do nich.",
  },
];

export default function PolishTextAlertsPage() {
  return (
    <>
      <SiteHeader locale="pl" />

      <main>
        {/* ---------- hero ---------- */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(1.5rem,1rem+2vw,2.5rem)]">
          <Container>
            <Eyebrow>Powiadomienia SMS</Eyebrow>
            <h1 className="mt-3 max-w-[24ch] text-4xl">
              SMS, gdy ktoś wyśle zapytanie
            </h1>
            <p className="text-ink-2 measure mt-6 text-lg">
              E-mail łatwo przegapić na dachu albo pod zlewem. Jeśli wolisz,
              żeby zawibrował telefon, tutaj to włączysz. Ta strona jest dla
              obecnych klientów {site.name} i to jedyny sposób, żeby dołączyć do
              programu.
            </p>
            <TranslationNote
              englishPath="/text-alerts"
              englishTitle="Turn on text alerts"
              extra="Sama zgoda i SMS-y są po angielsku, bo w takim brzmieniu program jest zarejestrowany u operatorów komórkowych."
            />
          </Container>
        </section>

        <Section divided>
          <Container>
            <div className="border-grow bg-grow-soft border-l-2 p-[clamp(1.25rem,1rem+1.5vw,2rem)]">
              <p className="text-ink measure text-lg font-semibold">
                To jest opcjonalne i niezależne od wszystkiego innego.
              </p>
              <p className="text-ink-2 measure mt-4">
                Zgoda nie jest warunkiem zakupu ani żadnej usługi, którą
                świadczymy. Twoja strona, plan opieki i cena są dokładnie takie
                same, niezależnie od tego, czy zaznaczysz pole poniżej, czy
                nigdy więcej nie otworzysz tej strony. Podpisanie naszej umowy o
                świadczenie usług niczego tu nie włącza i nikt nie jest przez
                nas dopisywany w Twoim imieniu.
              </p>
              <p className="text-ink-2 measure mt-4">
                Wolisz zostać przy e-mailach? Wtedy nie musisz nic robić.
                Zamknij stronę. Powiadomienia e-mail działają dalej tak jak
                dotąd i nie będziemy już o to pytać.
              </p>
            </div>
          </Container>
        </Section>

        {/* ---------- programme details ---------- */}
        <Section divided>
          <Container>
            <Eyebrow tone="platform">Na co się zgadzasz</Eyebrow>
            <dl className="mt-8">
              {programme.map((row) => (
                <div
                  key={row.term}
                  className="border-rule grid gap-2 border-b py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] md:gap-8"
                >
                  <dt className="text-lg font-semibold tracking-tight">
                    {row.term}
                  </dt>
                  <dd className="text-ink-2 m-0 text-sm leading-relaxed">
                    {row.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>

        {/* ---------- the form ---------- */}
        <Section divided>
          <Container>
            <Eyebrow>Włącz je</Eyebrow>
            <h2 className="mt-3 max-w-[22ch] text-3xl">
              Twój numer i Twoja zgoda
            </h2>
            <p className="text-ink-2 measure mt-5">
              Podaj numer komórkowy, na który mają przychodzić powiadomienia.
              Nie musi to być numer z Twojej strony i nie używamy go do niczego
              innego.
            </p>

            <div className="mt-9 max-w-[52rem]">
              <SmsOptInForm locale="pl" />
            </div>
          </Container>
        </Section>

        {/* ---------- the number itself ---------- */}
        <Section divided>
          <Container>
            <Eyebrow tone="platform">Co dzieje się z numerem</Eyebrow>
            <p className="text-ink-2 measure mt-4">
              Zapisujemy go z datą i z kopią dokładnych słów, przy których
              zaznaczono pole, więc zapis mówi, na co się zgodzono, a nie tylko,
              że na coś się zgodzono. Służy do wysyłania Ci powiadomień o Twoich
              własnych zapytaniach i do niczego więcej. Nie sprzedajemy ani nie
              udostępniamy Twoich danych dotyczących zgody na SMS ani danych
              osobowych stronom trzecim w celach marketingowych.
            </p>
            <p className="text-ink-2 measure mt-6">
              Szczegóły są w{" "}
              <Link href="/pl/prywatnosc" className="underline">
                polityce prywatności
              </Link>
              , a warunki programu w części o SMS-ach w{" "}
              <Link href="/pl/regulamin" className="underline">
                regulaminie
              </Link>
              .
            </p>
          </Container>
        </Section>

        {/* ---------- contact ---------- */}
        <Section divided>
          <Container>
            <Eyebrow>Pytania lub wyłączenie wiadomości</Eyebrow>
            <p className="text-ink-2 measure mt-4">
              Odpowiedz STOP na dowolną wiadomość albo skontaktuj się z nami
              bezpośrednio.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <a
                href={site.phoneHref}
                className="text-ink hover:text-grow text-lg font-semibold transition-colors duration-200"
              >
                {site.phone}
              </a>{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-ink hover:text-grow text-lg font-semibold [overflow-wrap:anywhere] transition-colors duration-200"
              >
                {site.email}
              </a>
            </p>
          </Container>
        </Section>
      </main>

      <SiteFooter locale="pl" />
    </>
  );
}
