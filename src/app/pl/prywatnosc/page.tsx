import Link from "next/link";

import { Container, Eyebrow } from "@/components/ui";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TranslationNote } from "@/components/TranslationNote";
import { polishMetadata } from "@/lib/pl-meta";
import { site } from "@/lib/site";

export const metadata = polishMetadata({
  englishPath: "/privacy",
  title: "Polityka prywatności",
  description:
    "Co Good Looking Digital zbiera, gdy korzystasz z tej strony, po co, kto to przetwarza i czego nigdy z tym nie robimy. Bez plików cookie, bez reklam i śledzenia między stronami, i bez niczego ładowanego od innych firm.",
});

/**
 * The privacy notice in Polish, to read. The English page at /privacy is the
 * binding one and says so at the top of this one.
 *
 * Its own page rather than a shared view with a locale, on purpose: the
 * English notice is checked by the mobile carriers and by an e2e spec
 * character for character, so it is left exactly as it was. Every claim here
 * mirrors a claim there; when the English changes, this changes with it,
 * date included.
 *
 * The one sentence the carriers require verbatim is quoted in English, with
 * the translation under it.
 */

const UPDATED = "22 grudnia 2026";

const collected = [
  {
    field: "Imię i nazwisko",
    required: true,
    why: "Żeby odpowiedzieć człowiekowi, a nie adresowi.",
  },
  {
    field: "E-mail",
    required: true,
    why: "Żeby wysłać potwierdzenie i Ci odpowiedzieć.",
  },
  {
    field: "Telefon",
    required: false,
    why: "Tylko jeśli chcesz, żebyśmy w sprawie zapytania zadzwonili albo napisali SMS, a nie tylko e-mail.",
  },
  {
    field: "Nazwa firmy",
    required: false,
    why: "Kontekst, żeby odpowiedź dotyczyła Twojej sytuacji.",
  },
  {
    field: "Czego potrzebujesz i budżet",
    required: false,
    why: "Żeby uczciwie powiedzieć, czy do siebie pasujemy, zanim ktokolwiek z nas poświęci na to czas.",
  },
  {
    field: "Skąd o nas wiesz",
    required: false,
    why: "Żeby wiedzieć, które z naszych działań naprawdę docierają do ludzi. Pytamy, bo wolimy nie ustalać tego, chodząc za Tobą krok w krok.",
  },
  {
    field: "Opis projektu",
    required: true,
    why: "To jest właśnie zapytanie.",
  },
];

const processors = [
  {
    name: "Vercel",
    role: "Hostuje tę stronę, uruchamia kod, który odbiera Twoje zapytanie, i anonimowo liczy wizyty (Vercel Web Analytics).",
  },
  {
    name: "MongoDB Atlas",
    role: "Przechowuje zapytania, na serwerach w Stanach Zjednoczonych.",
  },
  {
    name: "Resend",
    role: "Dostarcza powiadomienie do nas, potwierdzenie do Ciebie i nasze własne przypomnienie do nas.",
  },
  {
    name: "Google",
    role: "Nasza poczta (Google Workspace) i nasz firmowy numer telefonu (Google Voice). Gdy dostaniemy powiadomienie, Twoja wiadomość trafia tam do skrzynki, a rozmowy i SMS-y z Tobą przechodzą przez ten numer.",
  },
  {
    name: "Twilio",
    role: "Wysyła automatyczne powiadomienia SMS, i to tylko do klientów, którzy sami się na nie zgodzili. Kontakt z nami przez tę stronę nikogo do nich nie zapisuje.",
  },
];

/**
 * The count in the heading, spelled out and declined: Polish says "dwie
 * firmy" but "pięć firm", so the noun changes with the number.
 */
function companies(n: number): string {
  const words = ["Żadna", "Jedna", "Dwie", "Trzy", "Cztery", "Pięć", "Sześć"];
  const word = words[n] ?? String(n);
  const noun = n === 1 ? "firma" : n >= 2 && n <= 4 ? "firmy" : "firm";
  return `${word} ${noun}`;
}

export default function PolishPrivacyPage() {
  return (
    <>
      <SiteHeader locale="pl" />

      <main>
        <section className="pt-[clamp(2.5rem,1.5rem+5vw,5rem)] pb-[clamp(1.5rem,1rem+2vw,2.5rem)]">
          <Container>
            <p className="label text-muted flex items-center gap-3 before:block before:h-px before:w-7 before:bg-[var(--grow)] before:content-['']">
              Polityka prywatności &middot; ostatnia aktualizacja {UPDATED}
            </p>
            <h1 className="mt-7 max-w-[16ch] text-5xl">
              Co zbieramy i czego nigdy z tym nie robimy
            </h1>
            <p className="text-ink-2 mt-8 max-w-[52ch] text-xl">
              Krótko, konkretnie i zgodnie z prawdą. Wszystko poniżej opisuje
              to, co ta strona naprawdę robi - możesz to sprawdzić w kodzie
              źródłowym, który jest publiczny.
            </p>
            <TranslationNote
              englishPath="/privacy"
              englishTitle="Privacy Policy"
            />
          </Container>
        </section>

        {/* ---------- the short version ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <div className="border-grow bg-grow-soft border-l-2 p-[clamp(1.25rem,1rem+1.5vw,2rem)]">
              <Eyebrow tone="grow">W skrócie</Eyebrow>
              <ul className="mt-5 grid gap-3">
                {[
                  "Zbieramy to, co wpiszesz w formularz kontaktowy, oraz zwykłe dane techniczne, które otrzymuje każda strona internetowa.",
                  "Używamy tego, żeby Ci odpowiedzieć. To jedyny cel.",
                  "Nigdy tego nie sprzedajemy, nie wynajmujemy ani nie udostępniamy do cudzego marketingu.",
                  "Na tej stronie nie ma plików cookie ani skryptów reklamowych czy śledzących. Wizyty liczymy anonimowo i na tym koniec.",
                  "Zapytaj, co o Tobie przechowujemy, a powiemy. Poproś o usunięcie, a usuniemy.",
                ].map((line) => (
                  <li
                    key={line}
                    className="text-ink-2 grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3"
                  >
                    <span aria-hidden="true" className="text-grow">
                      →
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* ---------- who we are ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <div className="grid gap-[clamp(1.5rem,1rem+3vw,4rem)] lg:grid-cols-[14rem_minmax(0,1fr)]">
              <Eyebrow>Kim jesteśmy</Eyebrow>
              <div className="grid max-w-[62ch] gap-4">
                <p className="text-ink-2">
                  {site.legalName} to firma zajmująca się projektowaniem stron i
                  tworzeniem oprogramowania, zarejestrowana w stanie Illinois, i
                  to ona odpowiada za informacje opisane na tej stronie.
                </p>
                <p className="text-ink-2">
                  Jeśli chcesz, żeby coś z tej strony wyjaśnić, albo chcesz
                  wiedzieć, co o Tobie przechowujemy, napisz na{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-grow font-semibold"
                  >
                    {site.email}
                  </a>{" "}
                  lub zadzwoń pod{" "}
                  <a href={site.phoneHref} className="text-grow font-semibold">
                    {site.phone}
                  </a>
                  . Odbierze człowiek.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ---------- what you give us ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <Eyebrow>Co nam przekazujesz</Eyebrow>
            <h2 className="mt-3 max-w-[22ch] text-3xl">
              Tylko to, co jest w formularzu kontaktowym
            </h2>
            <p className="text-ink-2 measure mt-4">
              Oto wszystkie jego pola i powód, dla którego każde z nich
              istnieje. Jedynym innym formularzem na tej stronie jest zgoda na
              powiadomienia SMS, z której korzystają obecni klienci - opisujemy
              ją niżej.
            </p>

            <div className="mt-9 max-w-[52rem]">
              {collected.map((item) => (
                <div
                  key={item.field}
                  className="border-rule grid gap-x-6 gap-y-1 border-b py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-semibold tracking-tight">
                      {item.field}
                    </span>
                    <span className="label text-muted">
                      {item.required ? "wymagane" : "opcjonalne"}
                    </span>
                  </div>
                  <p className="text-ink-2 text-sm leading-relaxed">
                    {item.why}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-ink-2 measure mt-8">
              Jeśli podasz nam numer telefonu, możemy zadzwonić albo napisać SMS
              w sprawie Twojego zapytania, a jeśli będziemy razem pracować,
              także w sprawie projektu, z naszego firmowego numeru {site.phone}.
              Pisze do Ciebie człowiek, a nie automatyczny program, i nigdy nie
              jest to marketing. Jeśli wolisz tylko e-mail, daj nam znać.
            </p>
            <p className="text-ink-2 measure mt-4">
              Kiedy Twoje zapytanie do nas trafi, dodajemy do niego dwie własne
              notatki: <strong>czy na nie odpowiedzieliśmy</strong> i{" "}
              <strong>czy przypomnieliśmy sobie, żeby odpowiedzieć</strong>. Nic
              o Tobie - istnieją po to, żeby żadne zapytanie nie zostało po
              cichu bez odpowiedzi, a temu właśnie ma zapobiegać cały ten
              formularz. Przypomnienie trafia do nas. Nigdy nie dostaniesz od
              nas e-maila dlatego, że się spóźniamy.
            </p>
            <p className="text-ink-2 measure mt-4">
              Zapisujemy też, <strong>kiedy</strong> zapytanie dotarło, oraz{" "}
              <strong>identyfikator przeglądarki</strong>, który Twoje
              urządzenie wysyła z każdym żądaniem. Ten drugi mówi nam, czy
              formularz jest wypełniany na telefonie, czy na komputerze, i
              dzięki temu wiemy, że strona działa dla osób, które z niej
              korzystają.
            </p>
            <p className="text-ink-2 measure mt-4">
              Żeby formularz nie był nadużywany, na chwilę zapisujemy{" "}
              <strong>adres sieciowy</strong>, z którego przyszło zgłoszenie,
              tak aby to samo źródło nie mogło wysłać setek wiadomości na
              godzinę.{" "}
              <strong>Te zapisy usuwają się automatycznie po godzinie</strong> i
              nigdy nie są łączone z Twoim zapytaniem.
            </p>
            <p className="text-ink-2 measure mt-4">
              I jak każda strona internetowa, ta działa u dostawcy hostingu,
              który prowadzi zwykły rejestr żądań - jaka strona, kiedy, z
              jakiego adresu sieciowego i z jakiej przeglądarki. Widzimy te
              zapisy i mówią nam mniej więcej, jaki ruch jest na stronie. Nie
              używamy ich, żeby ustalić, kim jesteś, i nie łączymy ich z Twoim
              zapytaniem.
            </p>
            <p className="text-ink-2 measure mt-4">
              Wizyty liczymy też anonimowo za pomocą{" "}
              <strong>Vercel Web Analytics</strong>, usługi naszego dostawcy
              hostingu. Nie używa plików cookie, nie śledzi Cię na innych
              stronach i nie może ustalić, kim jesteś. Żeby policzyć
              odwiedzającego raz dziennie, używa tymczasowego kodu, który jest
              usuwany w ciągu doby. Widzimy tylko sumy: odwiedzane strony, kraj
              i stronę, z której przychodzisz, oraz to, czy korzystasz z
              telefonu, czy z komputera.
            </p>
          </Container>
        </section>

        {/* ---------- what we do not do ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <div className="grid gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-2">
              <div>
                <Eyebrow tone="platform">Czego nie robimy</Eyebrow>
                <h2 className="mt-3 max-w-[18ch] text-3xl">
                  Lista, której większość stron nie może napisać
                </h2>
                <p className="text-ink-2 mt-5 max-w-[42ch]">
                  Nic na tych stronach nie jest ładowane z innych miejsc. Nawet
                  czcionki są serwowane z naszej własnej domeny, więc żadna inna
                  firma nie dowiaduje się, że tu jesteś.
                </p>
              </div>

              <ul className="border-rule-strong border-t-2 pt-4">
                {[
                  "Nie ustawiamy żadnych plików cookie. Ani jednego, żadnego rodzaju.",
                  "Nie używamy skryptów reklamowych ani śledzących. Wizyty liczymy wyłącznie anonimowo, bez niczego, co śledzi Cię na innych stronach.",
                  "Nie ma pikseli reklamowych ani przycisków portali społecznościowych, które coś raportują.",
                  "Nie ładujemy skryptów, czcionek ani obrazów od innych firm.",
                  "Nie sprzedajemy, nie wynajmujemy i nie wymieniamy Twoich danych.",
                  "Nie zapisujemy Cię do newslettera ani do żadnej wysyłki marketingowej.",
                  "Nie budujemy Twojego profilu i nie śledzimy Cię między wizytami.",
                  "Nigdy nie wysyłamy SMS-ów marketingowych, a kontakt z nami nie zapisuje Cię na automatyczne powiadomienia.",
                ].map((line) => (
                  <li
                    key={line}
                    className="border-rule text-ink-2 grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3 border-b py-3 text-sm"
                  >
                    <span aria-hidden="true" className="text-platform">
                      -
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* ---------- processors ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <Eyebrow>Kto jeszcze ma do nich dostęp</Eyebrow>
            <h2 className="mt-3 max-w-[24ch] text-3xl">
              {companies(processors.length)}, każda z jednym zadaniem
            </h2>
            <p className="text-ink-2 measure mt-4">
              Część mechanizmów działających za tą stroną należy do innych firm.
              Twoje zapytanie przechodzi tylko przez te poniżej, a każdą z nich
              wymieniamy z nazwy, żeby można było przeczytać jej warunki. Żadna
              z nich nie może wykorzystywać Twoich danych do własnych celów.
            </p>

            <div className="mt-9 max-w-[52rem]">
              {processors.map((processor) => (
                <div
                  key={processor.name}
                  className="border-rule grid gap-x-6 gap-y-1 border-b py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
                >
                  <span className="font-semibold tracking-tight">
                    {processor.name}
                  </span>
                  <p className="text-ink-2 text-sm leading-relaxed">
                    {processor.role}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ---------- keeping and deleting ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <div className="grid gap-[clamp(1.5rem,1rem+3vw,4rem)] lg:grid-cols-[14rem_minmax(0,1fr)]">
              <Eyebrow>Jak długo to przechowujemy</Eyebrow>
              <div className="grid max-w-[62ch] gap-4">
                <p className="text-ink-2">
                  Zapytania przechowujemy tak długo, jak są przydatne - rozmowa,
                  która ucichła w marcu, może mieć znaczenie w październiku, a
                  wolimy pamiętać, kim jesteś, niż prosić, żeby wszystko
                  tłumaczyć od nowa.
                </p>
                <p className="text-ink-2">
                  Nie będziemy udawać, że działa tu automatyczny licznik, bo go
                  nie ma.{" "}
                  <strong>
                    Poproś nas o usunięcie zapytania, a usuniemy je i
                    potwierdzimy to w ciągu trzydziestu dni.
                  </strong>{" "}
                  Jedyne zapisy, które wygasają same, to te chroniące przed
                  nadużyciami, opisane wyżej - znikają po godzinie.
                </p>
                <p className="text-ink-2">
                  Jeśli będziemy razem pracować, informacje o projekcie obejmuje
                  umowa, którą podpisujemy, a nie ta strona.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ---------- text alerts ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <div className="grid gap-[clamp(1.5rem,1rem+3vw,4rem)] lg:grid-cols-[14rem_minmax(0,1fr)]">
              <Eyebrow>Powiadomienia SMS, jeśli jesteś klientem</Eyebrow>
              <div className="grid max-w-[62ch] gap-4">
                <p className="text-ink-2">
                  Ta część nie dotyczy odwiedzania strony. Obowiązuje tylko
                  wtedy, gdy jesteś naszym klientem i zgodzisz się na
                  powiadomienia SMS o zapytaniach, co robisz samodzielnie na
                  naszej{" "}
                  <Link href="/pl/powiadomienia-sms" className="underline">
                    stronie powiadomień SMS
                  </Link>
                  . Nie zapisuje Cię na nie ani podpisanie naszej umowy, ani
                  wysłanie nam zapytania przez tę stronę.
                </p>
                <p className="text-ink-2">
                  Jeśli to Cię dotyczy, przechowujemy jeden numer komórkowy,
                  Twój, i używamy go do jednego: żeby powiadomić Cię, że na
                  Twojej własnej stronie pojawiło się zapytanie. Obok niego
                  przechowujemy datę wyrażenia zgody i kopię treści, na którą
                  się zgodzono - to jest dowód, że zgoda istnieje. Twój operator
                  może naliczyć opłaty za wiadomości i transmisję danych.
                  Odpowiedz STOP na dowolny z tych SMS-ów, a przestaną
                  przychodzić.
                </p>
                {/* The carriers require this sentence word for word, so it
                    stays in English here too, with the translation after it. */}
                <p className="text-ink-2">
                  Operatorzy komórkowi wymagają dokładnie tych słów, więc
                  podajemy je w oryginale:{" "}
                  <span lang="en" className="text-ink font-semibold">
                    We do not sell or share your SMS opt-in data or personal
                    information with third parties for marketing purposes.
                  </span>{" "}
                  Po polsku: nie sprzedajemy ani nie udostępniamy Twoich danych
                  dotyczących zgody na SMS ani danych osobowych stronom trzecim
                  w celach marketingowych.
                </p>
                <p className="text-ink-2">
                  Pełne warunki programu znajdziesz w części o SMS-ach w naszym{" "}
                  <Link href="/pl/regulamin" className="underline">
                    regulaminie
                  </Link>
                  .
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ---------- signups from goodtoload.com ---------- */}
        <section
          id="goodtoload"
          className="border-rule scroll-mt-20 border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]"
        >
          <Container>
            <div className="grid gap-[clamp(1.5rem,1rem+3vw,4rem)] lg:grid-cols-[14rem_minmax(0,1fr)]">
              <Eyebrow>Powiadomienia GoodToLoad</Eyebrow>
              <div className="grid max-w-[62ch] gap-4">
                <p className="text-ink-2">
                  GoodToLoad, nasze bezpłatne narzędzie do sprawdzania danych na
                  goodtoload.com, ma pole dla każdego, kto chce się dowiedzieć,
                  gdy pojawią się automatyczne cotygodniowe kontrole i alerty.
                  Wpisz w nie swój adres e-mail, a zostanie on wysłany tutaj i
                  zapisany wraz z godziną.{" "}
                  <strong>Nic więcej nie jest wysyłane</strong>: ani Twoje
                  pliki, ani wyniki, ani nic o tym, co sprawdzano.
                </p>
                <p className="text-ink-2">
                  Używamy tego adresu do jednego e-maila, gdy kontrole będą
                  gotowe.{" "}
                  <strong>
                    Jeśli zdecydujemy się ich nie budować, usuniemy listę.
                  </strong>{" "}
                  Adres nie trafia nigdzie indziej. Jeśli chcesz, żebyśmy
                  usunęli go wcześniej, napisz na{" "}
                  <a href={`mailto:${site.email}`} className="underline">
                    {site.email}
                  </a>
                  , a zrobimy to w ciągu trzydziestu dni. Tak jak przy
                  formularzu kontaktowym, adres sieciowy, z którego przyszło
                  zgłoszenie, jest zapisywany na godzinę, żeby zapobiec
                  nadużyciom, a potem usuwany.
                </p>
                <p className="text-ink-2">
                  goodtoload.com liczy wizyty anonimowo tak samo jak ta strona,
                  za pomocą Vercel Web Analytics: bez plików cookie, tylko sumy
                  odwiedzanych stron, krajów, źródeł wizyt oraz tego, czy
                  korzystasz z telefonu, czy z komputera.{" "}
                  <strong>
                    Nigdy nie widzi Twoich plików ani wyników
                  </strong>
                  , które zostają w Twojej przeglądarce.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ---------- device storage ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <div className="grid gap-[clamp(1.5rem,1rem+3vw,4rem)] lg:grid-cols-[14rem_minmax(0,1fr)]">
              <Eyebrow>Zapisywane na Twoim urządzeniu</Eyebrow>
              <div className="grid max-w-[62ch] gap-4">
                <p className="text-ink-2">
                  Dwie drobne rzeczy i żadna z nich nie jest plikiem cookie.
                  Jeśli użyjesz przełącznika jasnego i ciemnego motywu,
                  zapamiętujemy Twój wybór, żeby strona nie zmieniła się przy
                  następnej wizycie. Jeśli użyjesz przełącznika języka,
                  pamiętamy go tylko do zamknięcia tej karty przeglądarki. Żadna
                  z tych informacji nigdy nie jest do nas wysyłana, a
                  wyczyszczenie danych przeglądarki usuwa obie.
                </p>
                <p className="text-ink-2">
                  Jeśli trafisz tu z linku w GoodToLoad, naszym bezpłatnym
                  narzędziu do sprawdzania danych, lub w GoodToFind, naszym
                  bezpłatnym teście widoczności w AI, karta przeglądarki
                  zapamiętuje słowo &bdquo;goodtoload&rdquo; lub
                  &bdquo;goodtofind&rdquo; do czasu jej zamknięcia. Dociera ono
                  do nas tylko wtedy, gdy wyślesz zapytanie - wtedy widać, że
                  przyszło stamtąd, i wiemy, które z naszych projektów naprawdę
                  przyprowadzają tu ludzi.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ---------- rights + security ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,3.75rem)]">
          <Container>
            <div className="grid gap-[clamp(2rem,1rem+4vw,4.5rem)] lg:grid-cols-2">
              <div className="grid gap-4">
                <Eyebrow tone="grow">O co możesz poprosić</Eyebrow>
                <p className="text-ink-2 max-w-[44ch]">
                  Napisz na{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-grow font-semibold"
                  >
                    {site.email}
                  </a>{" "}
                  i poproś, żebyśmy przesłali Ci wszystko, co o Tobie
                  przechowujemy, poprawili coś, co się nie zgadza, albo usunęli
                  wszystko. Zrobimy to w ciągu trzydziestu dni i nie zapytamy
                  dlaczego.
                </p>
                <p className="text-ink-2 max-w-[44ch]">
                  Nie musisz powoływać się na żadne przepisy. Wystarczy
                  poprosić.
                </p>
              </div>

              <div className="grid gap-4">
                <Eyebrow tone="platform">Jak to jest chronione</Eyebrow>
                <p className="text-ink-2 max-w-[44ch]">
                  Wszystko przesyłane jest szyfrowanym połączeniem. Ta strona w
                  ogóle odrzuca nieszyfrowane żądania, a połączenia z bazą
                  danych nie da się nawiązać bez szyfrowania. Nasz dostawca bazy
                  danych szyfruje to, co przechowuje.
                </p>
                <p className="text-ink-2 max-w-[44ch]">
                  Konto, którego nasza strona używa do łączenia się z bazą
                  danych, może odczytywać i zapisywać zapytania i nic poza tym -
                  nie ma dostępu do żadnych innych danych, nawet gdyby dane
                  logowania wyciekły.
                </p>
                <p className="text-ink-2 max-w-[44ch]">
                  Żaden system nie jest doskonały. Jeśli coś pójdzie nie tak i
                  będzie Cię to dotyczyć, powiemy Ci, co się stało, zamiast
                  liczyć, że nikt nie zauważy.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ---------- closing ---------- */}
        <section className="border-rule border-t py-[clamp(2.25rem,1.5rem+3vw,4rem)]">
          <Container>
            <div className="grid gap-6">
              <div className="grid max-w-[62ch] gap-4">
                <Eyebrow>Dzieci i zmiany</Eyebrow>
                <p className="text-ink-2">
                  Ta strona jest dla firm. Nie jest skierowana do dzieci i
                  świadomie nie zbieramy niczego od osób poniżej szesnastego
                  roku życia.
                </p>
                <p className="text-ink-2">
                  Jeśli ta polityka się zmieni, zmienimy datę na górze. Jeśli
                  zmiana faktycznie wpływa na to, co dzieje się z Twoimi danymi,
                  powiemy, co się zmieniło, zamiast po cichu podmieniać stronę.
                </p>
                <p className="text-ink-2">
                  <strong>Co zmieniło się 14 grudnia 2026:</strong> jeśli podasz
                  nam numer telefonu, możemy teraz zadzwonić albo napisać SMS w
                  sprawie zapytania lub projektu z naszego firmowego numeru.
                  Automatyczne powiadomienia SMS się nie zmieniły. Przełącznik
                  języka pamięta Twój wybór już tylko do zamknięcia karty.
                </p>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-8 pt-4">
                <p className="text-muted max-w-[46ch] text-sm">
                  Pytania o cokolwiek z tego trafiają tam, gdzie wszystko inne.
                </p>
                <Link
                  href="/pl/kontakt"
                  className="bg-grow text-grow-ink px-7 py-4 text-sm font-bold whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
                >
                  Zapytaj nas →
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter locale="pl" />
    </>
  );
}
