import Link from "next/link";

import { Container, Eyebrow, Section } from "@/components/ui";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TranslationNote } from "@/components/TranslationNote";
import { polishMetadata } from "@/lib/pl-meta";
import { site } from "@/lib/site";
import { CLAUSE_12_6, CLAUSE_12_6_PL } from "@/lib/sms-terms";

export const metadata = polishMetadata({
  englishPath: "/terms",
  title: "Regulamin",
  description:
    "Warunki korzystania z goodlookingdigital.com oraz warunki programu powiadomień SMS o zapytaniach: kto dostaje wiadomości, jak często i jak je wyłączyć.",
});

/**
 * The terms in Polish, to read. /terms is the binding page, and the one a
 * carrier reviewer checks, so it is left exactly as it was and this page says
 * so at the top.
 *
 * Clause 12.6 is quoted in English first, because the agreement is in English,
 * and translated underneath. Both come from sms-terms.ts, the same file the
 * English page quotes from. The canonical rates line is shown in English
 * beside its translation for the same reason.
 */

const siteTerms = [
  {
    term: "Ta strona to informacja, nie oferta",
    detail:
      "Opisy na tej stronie mówią, czym się zajmujemy. Nie są wyceną ani umową. Wycena to pisemny zakres prac (Statement of Work) i nic nie jest uzgodnione, dopóki obie strony go nie podpiszą.",
  },
  {
    term: "Wysłanie zapytania nie jest zleceniem",
    detail:
      "Formularz kontaktowy zaczyna rozmowę. Samą pracę reguluje nasza umowa o świadczenie usług, którą przeczytasz i podpiszesz, zanim cokolwiek się zacznie.",
  },
  {
    term: "Co należy do nas",
    detail:
      "Teksty, projekt i kod tej strony należą do nas. Strony demonstracyjne, do których prowadzą linki, należą do nas lub do naszych klientów, a logo i zdjęcia stockowe w nich należą do ich właścicieli.",
  },
  {
    term: "Bez gwarancji na samą stronę",
    detail:
      "Dbamy o to, żeby ta strona była aktualna i dostępna, ale publikujemy ją taką, jaka jest. To, co gwarantujemy w odniesieniu do pracy wykonanej dla Ciebie, określa umowa, a nie ta strona.",
  },
  {
    term: "Prawo właściwe",
    detail:
      "Prawo stanu Illinois, a wszelkie spory rozstrzygają sądy hrabstwa Will. Tak samo jak w umowie o świadczenie usług, żeby jedno nigdy nie przeczyło drugiemu.",
  },
];

const smsFacts = [
  {
    term: "Kto dostaje wiadomości",
    detail:
      "Tylko nasi klienci i tylko ci, którzy sami wyrazili zgodę na naszej stronie powiadomień SMS. Nigdy osoby wypełniające formularz na stronie klienta i nigdy nikt tylko dlatego, że się z nami skontaktował.",
  },
  {
    term: "Co zawierają wiadomości",
    detail:
      "Informację, że na Twojej stronie pojawiło się zapytanie, od kogo, jak się z tą osobą skontaktować i pierwszą linijkę tego, co napisała. W ramach tego programu nie wysyłamy niczego innego.",
  },
  {
    term: "Jak często",
    detail:
      "Jedna wiadomość na każde zapytanie. W większości firm to kilka tygodniowo. Bez harmonogramu, bez zestawień i bez marketingu.",
  },
  {
    term: "Koszt",
    detail:
      "Nie pobieramy opłat za wiadomości. Twój operator komórkowy może naliczyć opłaty według swoich zwykłych stawek.",
  },
  {
    term: "Jak je wyłączyć",
    detail:
      "Odpowiedz STOP na dowolną wiadomość, a natychmiast przestaną przychodzić. Możesz też po prostu nas o to poprosić. Odpowiedz HELP, żeby dostać nasze dane kontaktowe.",
  },
  {
    term: "Operatorzy",
    detail:
      "Operatorzy nie odpowiadają za opóźnione lub niedostarczone wiadomości.",
  },
];

function Facts({ rows }: { rows: { term: string; detail: string }[] }) {
  return (
    <dl className="mt-8">
      {rows.map((row) => (
        <div
          key={row.term}
          className="border-rule grid gap-2 border-b py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] md:gap-8"
        >
          <dt className="text-lg font-semibold tracking-tight">{row.term}</dt>
          <dd className="text-ink-2 m-0 text-sm leading-relaxed">
            {row.detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function PolishTermsPage() {
  return (
    <>
      <SiteHeader locale="pl" />

      <main>
        {/* ---------- hero ---------- */}
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(1.5rem,1rem+2vw,2.5rem)]">
          <Container>
            <Eyebrow>Regulamin</Eyebrow>
            <h1 className="mt-3 max-w-[20ch] text-4xl">Regulamin</h1>
            <p className="text-ink-2 measure mt-6 text-lg">
              Krótko, bo o stronie, która mówi, czym się zajmujemy, nie ma wiele
              do powiedzenia. Warunki, które naprawdę mają znaczenie, są w
              umowie, którą podpisuje się przed rozpoczęciem pracy.{" "}
              {site.legalName}, Mokena, Illinois.
            </p>
            <TranslationNote
              englishPath="/terms"
              englishTitle="Terms of Service"
            />
          </Container>
        </section>

        {/* ---------- using the site ---------- */}
        <Section divided>
          <Container>
            <Eyebrow>Korzystanie z tej strony</Eyebrow>
            <Facts rows={siteTerms} />
          </Container>
        </Section>

        {/* ---------- sms terms ---------- */}
        <Section divided>
          <Container>
            <Eyebrow tone="platform">Warunki SMS</Eyebrow>
            <h2 className="mt-3 max-w-[22ch] text-3xl">
              SMS-y z powiadomieniami o zapytaniach
            </h2>

            <div className="border-grow bg-grow-soft mt-7 border-l-2 p-[clamp(1.25rem,1rem+1.5vw,2rem)]">
              <p className="text-ink-2 measure">
                Osoba, która wypełniła formularz na stronie zbudowanej przez nas
                dla kogoś innego,{" "}
                <span className="text-ink font-semibold">
                  nigdy nie dostanie od nas SMS-a.
                </span>{" "}
                Osoba, która wysłała nam zapytanie, nie jest zapisywana do tego
                programu, choć jeśli podała numer, możemy sami, jako ludzie,
                napisać do niej SMS w sprawie zapytania. Ten program wysyła
                wiadomości tylko w jedną stronę: od {site.legalName} do
                właściciela firmy, w sprawie jego własnych zapytań, bo
                właściciel sam o to poprosił na naszej stronie.
              </p>
            </div>

            <Facts rows={smsFacts} />

            <p className="text-ink measure mt-8 font-semibold">
              Mogą obowiązywać opłaty za wiadomości i transmisję danych.
            </p>
            <p className="text-muted measure mt-1 text-sm">
              W oryginale:{" "}
              <span lang="en">Message and data rates may apply.</span>
            </p>
          </Container>
        </Section>

        {/* ---------- consent ---------- */}
        <Section divided>
          <Container>
            <Eyebrow tone="platform">Jak wyraża się zgodę</Eyebrow>
            <p className="text-ink-2 measure mt-4">
              Na jednej stronie, przez jedną osobę, zaznaczeniem jednego pola,
              które nie jest zaznaczone z góry. Ta strona to{" "}
              <Link
                href="/pl/powiadomienia-sms"
                className="[overflow-wrap:anywhere] underline"
              >
                goodlookingdigital.com/pl/powiadomienia-sms
              </Link>
              , jest publiczna i to jedyny sposób, żeby dołączyć do programu.
            </p>
            <p className="text-ink-2 measure mt-4">
              Podpisanie naszej umowy o świadczenie usług nie oznacza zgody i
              nigdy nie ma takiego skutku. Mówi o tym sama umowa, w punkcie
              poniżej. Umowa jest po angielsku, więc przytaczamy go słowo w
              słowo w oryginale, a pod spodem w tłumaczeniu.
            </p>

            <figure className="border-rule-strong bg-surface-2 mt-8 max-w-[68ch] border-l-2 p-[clamp(1.25rem,1rem+1.5vw,2rem)]">
              <figcaption className="label text-muted">
                Umowa o świadczenie usług, punkt 12.6
              </figcaption>
              <p
                lang="en"
                className="font-display mt-4 text-lg leading-relaxed"
              >
                <span className="font-semibold">{CLAUSE_12_6.heading}</span>{" "}
                {CLAUSE_12_6.body}
              </p>
              <p className="label text-muted mt-6">Tłumaczenie</p>
              <p className="text-ink-2 mt-3 leading-relaxed">
                <span className="font-semibold">{CLAUSE_12_6_PL.heading}</span>{" "}
                {CLAUSE_12_6_PL.body}
              </p>
            </figure>

            <p className="text-ink-2 measure mt-8">
              Każda zgoda jest zapisywana z datą i z kopią dokładnej treści,
              która była na ekranie, więc zapis mówi, na co się zgodzono, a nie
              tylko, że na coś się zgodzono. Klient, który nie zaznaczył pola,
              nie dostaje wiadomości, a klient, który poprosi o ich wyłączenie,
              zostaje usunięty z listy tego samego dnia.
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
            <p className="text-ink-2 mt-8 text-sm">
              Co robimy z samym numerem i ze wszystkim innym, co zbieramy,
              opisuje{" "}
              <Link href="/pl/prywatnosc" className="underline">
                polityka prywatności
              </Link>
              .
            </p>
          </Container>
        </Section>
      </main>

      <SiteFooter locale="pl" />
    </>
  );
}
