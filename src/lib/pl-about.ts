/**
 * The About page in both languages.
 *
 * The English bio stays in site.ts. The Polish one is first person and
 * masculine, because it is Rafał speaking about himself, as the English is.
 * The Polish page uses his full name, Rafał; the English one says Raf.
 * The page's own headings, which used to sit in the page file, are here.
 */

import { sameShape, type Widen } from "@/lib/pl-shape";
import { about, site } from "@/lib/site";

export const aboutPl: Widen<typeof about> = {
  portrait: {
    src: about.portrait.src,
    width: about.portrait.width,
    height: about.portrait.height,
    alt: "Rafał, założyciel Good Looking Digital, w szarym garniturze, uśmiechnięty, z założonymi rękami",
    greeting: "Cześć, jestem Rafał.",
    tagline:
      "„Good Looking” dotyczy stron. Za wygląd właściciela firma nie odpowiada.",
    role: "Założyciel, Good Looking Digital",
  },
  metaTitle: "O nas",
  metaDescription:
    "Blisko dwadzieścia lat w branży technologicznej, ostatnie dziesięć przy budowie oprogramowania full-stack dla dużych firm, w tym dla firmy z listy Fortune 5. Teraz strony i aplikacje dla firm z Mokeny, całego Chicagoland i każdego miejsca, gdzie jest przeglądarka.",
  heroTitle: "Inżynier, któremu zależy na tym, jak strona wygląda i działa.",
  heroLede:
    "Blisko dwadzieścia lat w branży technologicznej. Ostatnie dziesięć przy budowie oprogramowania full-stack dla dużych amerykańskich firm, w tym dla firmy z listy Fortune 5. Siedziba w Illinois, praca w całym Chicagoland - i wszędzie tam, gdzie jest przeglądarka.",
  story: [
    "Większość tego czasu to aplikacje korporacyjne, z których korzystają tysiące ludzi, w firmie z listy Fortune 5 i w innych dużych amerykańskich firmach. Frontend w React i Angularze, backend w Javie i Spring Boot albo w Node, pod spodem SQL i MongoDB, AWS i Google Cloud, a do tego testy na każdym poziomie, od jednostkowych po end-to-end.",
    "Ten zakres jest celowy. Praca na wszystkich poziomach oznacza, że projekt nie przechodzi przez trzy firmy, zanim zostanie skończony. Oznacza też, że osoba, z którą rozmawiasz przy pierwszym telefonie, to ta sama osoba, która pisze kod, i ta, która odbierze, gdy coś się zepsuje dwa lata później. Agencje zwykle stawiają z przodu handlowca, a z tyłu kogoś młodszego stażem.",
    "Najbardziej zależy mi na całym produkcie: na tym, jak wygląda, jak dobrze działa i jak wygodnie korzysta z niego człowiek po drugiej stronie ekranu. Wiele osób potrafi sprawić, że coś dobrze wygląda, i wiele potrafi sprawić, że coś działa. Robienie jednego i drugiego w tym samym projekcie, bez przekazywania pracy w połowie, to właśnie to, co oznacza nazwa.",
  ],
  signature: {
    eyebrow: "Projekt, z którego jestem najbardziej zadowolony",
    title: "Wyciągnęliśmy zespół z arkuszy kalkulacyjnych",
    body: [
      "Grupa analityków biznesowych spędzała dni na wpisywaniu dużych ilości danych do wspólnych arkuszy. Gorsze od pisania było czekanie - plik otwarty przez jedną osobę był zablokowany dla wszystkich innych, więc praca ustawiała się w kolejce za tym, kto akurat go miał.",
      "Zespół, w którym byłem, zbudował im zamiast tego prawdziwą aplikację: interfejs, po którym dało się sprawnie poruszać, backend i bazę danych, a do tego walidację, która wyłapywała błędy w trakcie wpisywania, a nie tydzień później. Czas wprowadzania danych wyraźnie spadł, a wąskie gardło zniknęło.",
      "Podziękowania przychodziły jeszcze przez wiele miesięcy. Nie za architekturę - za to, że odzyskali swoje popołudnia. To było w firmie z listy Fortune 5 i nadal jest to praca, z której jestem najbardziej zadowolony.",
    ],
  },
  highlights: [
    "Aplikacje korporacyjne używane przez tysiące osób, wewnętrzne i dla klientów",
    "Wywiady z użytkownikami i badania UX, prowadzone osobiście",
    "Lata pracy u boku wyspecjalizowanych zespołów UI/UX",
    "Współpraca z kadrą kierowniczą po stronie biznesu",
    "Pełna odpowiedzialność, od schematu bazy danych po ostatni piksel",
    "Testy automatyczne na poziomie jednostkowym, integracyjnym i end-to-end",
  ],
  verify: {
    title: "Sprawdź wszystko",
    body: "Wszystko na tej stronie da się zweryfikować. Zanim zdecydujesz się na współpracę, poproś o CV, LinkedIn albo cokolwiek innego, co chcesz potwierdzić, i wszystko dostaniesz.",
    cta: "Zapytaj mailowo",
    subject: "Weryfikacja doświadczenia",
  },
  principles: [
    {
      title: "Cena od razu",
      body: "Stała wycena w ciągu jednego dnia roboczego od chwili, gdy usłyszymy, czego potrzebujesz, na piśmie i przed rozpoczęciem pracy. Jeśli projekt nie mieści się w budżecie, ta rozmowa odbywa się przy pierwszym telefonie, a nie po trzech spotkaniach.",
    },
    {
      title: "Najpierw dowód, potem obietnica",
      body: "Każdą możliwość opisaną na tej stronie potwierdza wykonana praca. Gdy czegoś jeszcze nie oferujemy, piszemy to wprost, zamiast to po cichu sugerować.",
    },
    {
      title: "Testujemy to, co oddajemy",
      body: "Procesy, których awaria kosztuje Cię pieniądze, dostają testy automatyczne, więc zepsuty formularz wyłapie maszyna, a nie zgłosi go klient, który w końcu zrezygnował.",
    },
    {
      title: "Wszystko należy do Ciebie",
      body: "Strona, domena, treści, profile w serwisach. Dostęp dostajemy od Ciebie i nigdy go nie przetrzymujemy. Odejście powinno być łatwe i dlatego takie jest.",
    },
  ],
  limits: [
    "Nie zarządzamy budżetami reklamowymi - zakładamy strony i profile, ale nie prowadzimy kampanii",
    "Automatyzacja desktopowa i robotyczna (RPA) starego oprogramowania jest poza zakresem",
    "Firma działa obok pracy na pełen etat, więc terminy są uczciwe, a nie optymistyczne",
    "Jeśli zleceniu lepiej przysłużyłaby się duża agencja, mówimy to wprost",
  ],
};

sameShape(about, aboutPl, "aboutPl");

/** The page's own headings. */
export const aboutWords = {
  en: {
    region: `${site.region}, United States`,
    hiring: "Who you are hiring",
    unusual: "Not typical for a solo shop",
    howEyebrow: "How the work runs",
    howTitle: "Four things you can hold us to",
    limitsEyebrow: "What this is not",
    limitsTitle: "The limits, said out loud",
    limitsBody:
      "Every agency site lists what it does. Fewer list what they will turn down, which is the more useful half if you are trying to work out whether to call.",
    closingTitle: `Based in ${site.state}. Working wherever there is a browser.`,
    closingBody:
      "Local enough to meet you. Remote enough that it has never mattered.",
    start: "Start a project →",
  },
  pl: {
    region: `${site.region}, Stany Zjednoczone`,
    hiring: "Kogo zatrudniasz",
    unusual: "Nietypowe jak na jednoosobową firmę",
    howEyebrow: "Jak wygląda praca",
    howTitle: "Cztery rzeczy, z których możesz nas rozliczyć",
    limitsEyebrow: "Czym to nie jest",
    limitsTitle: "Ograniczenia, powiedziane na głos",
    limitsBody:
      "Każda agencja wypisuje, co robi. Mniej z nich wypisuje, czego się nie podejmie, a to bardziej przydatna połowa, jeśli zastanawiasz się, czy zadzwonić.",
    closingTitle: `Siedziba w ${site.state}. Praca wszędzie tam, gdzie jest przeglądarka.`,
    closingBody:
      "Na tyle blisko, żeby się spotkać. Na tyle zdalnie, że nigdy nie miało to znaczenia.",
    start: "Zacznij projekt →",
  },
};
