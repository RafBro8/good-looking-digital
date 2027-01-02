/**
 * The Polish site's words.
 *
 * Every set here mirrors an English one in site.ts or work.ts and is held to
 * its shape, so a field added to the English copy is a type error here until
 * it has been translated. Lists that are looked up by their English key (the
 * service rows, the featured projects) go through `must`, which fails the
 * build on a missing translation rather than printing English in the middle
 * of a Polish page, or nothing at all.
 *
 * The house rules carry over: no published prices, no long dashes (a spaced
 * hyphen instead), and the visitor is addressed as Ty, capitalised, as in a
 * letter.
 */

import {
  capabilities,
  paths,
  proofPoints,
  type Capability,
  type HomeCopy,
  type PathId,
  type ServicePath,
} from "@/lib/site";
import { countWord, forSaleCount, type WorkProject } from "@/lib/work";

const PL_COUNTS = [
  "Żadna",
  "Jedna",
  "Dwie",
  "Trzy",
  "Cztery",
  "Pięć",
  "Sześć",
  "Siedem",
  "Osiem",
  "Dziewięć",
  "Dziesięć",
] as const;

function must<T>(table: Record<string, T>, key: string, what: string): T {
  const found = table[key];
  if (found === undefined) {
    throw new Error(`No Polish translation for ${what} "${key}" in pl.ts`);
  }
  return found;
}

export const sitePl = {
  tagline: "Dobrze wygląda. Działa jeszcze lepiej.",
  description:
    "Strony internetowe, branding i marketing dla małych firm. Aplikacje na zamówienie, portale i testy automatyczne dla firm, którym sama strona już nie wystarcza.",
  reach: "w całym Chicagoland i wszędzie tam, gdzie jest przeglądarka",
};

export const homePl: HomeCopy = {
  regionLine: "Chicagoland - i wszędzie tam, gdzie jest przeglądarka",
  heading: {
    lead: "Dobrze wygląda. Działa",
    emphasis: "jeszcze lepiej",
    tail: ".",
  },
  intro:
    "Strony internetowe i branding dla małych firm. Aplikacje, portale i testy automatyczne dla firm, którym sama strona już nie wystarcza.",
  growCta: "Rozwiń moją firmę",
  platformCta: "Zbuduj moją platformę",
  ticker: [
    "Dekarze",
    "Firmy ogrodnicze",
    "Salony",
    "Elektrycy",
    "Dentyści",
    "Firmy transportowe",
    "Firmy budowlane",
    "HVAC",
    "Agenci nieruchomości",
    "Restauracje",
    "Prawnicy",
    "Portale klienta",
    "Systemy rezerwacji",
    "Panele dla pracowników",
  ],
  pathsTitle: "Dwa rodzaje klientów. Jeden standard pracy.",
  pathsLabel: "Wybierz swoją ścieżkę",
  capabilitiesEyebrow: "Co robimy",
  capabilitiesTitle: "Wszystko pomiędzy pomysłem a telefonem od klienta",
  proofEyebrow: "Dlaczego to działa dalej",
  proofTitle: "Każdą stronę testujemy jak oprogramowanie",
  proofBody: [
    "Większość agencji oddaje stronę i liczy, że będzie działać. My piszemy testy automatyczne dla tych części, których awaria kosztuje Cię pieniądze, i uruchamiamy je przy każdej zmianie. Dzięki temu zepsuty formularz rezerwacji wyłapiemy my, a nie zgłosi go Twój klient.",
    "Robimy to także w aplikacjach, których nie zbudowaliśmy.",
  ],
  proofLink: "Więcej o aplikacjach i platformach",
  closingTitle: {
    lead: "Powiedz nam, co Twoja firma ma",
    emphasis: "robić",
    tail: ".",
  },
  closingBody:
    "Opisz, czego potrzebujesz i kto ma do Ciebie dzwonić. W ciągu jednego dnia roboczego dostaniesz plan i stałą cenę, bez zobowiązań.",
  closingCta: "Zacznij projekt",
};

const capabilityCopy: Record<string, Omit<Capability, "path">> = {
  Websites: {
    name: "Strony internetowe",
    description:
      "Projektowane i budowane od zera. Bez szablonów, bez kreatorów stron i bez comiesięcznego okupu za edycję własnych tekstów.",
  },
  "Brand & identity": {
    name: "Marka i identyfikacja",
    description:
      "Logo, kolory i krój pisma, które dobrze wyglądają i na drzwiach samochodu firmowego, i w małym zdjęciu profilowym.",
  },
  "Local presence": {
    name: "Obecność lokalna",
    description:
      "Google, Facebook, Instagram, Yelp i Nextdoor ustawione spójnie z Twoją stroną, żeby ludzie z Twojej okolicy znajdowali Cię wszędzie, gdzie szukają.",
  },
  "Lead capture": {
    name: "Obsługa zapytań",
    description:
      "Formularz, baza danych za nim, powiadomienie, które dociera do Ciebie w kilka sekund, i potwierdzenie dla klienta. Nie kupujemy reklam - zajmujemy się tym, co dzieje się, gdy ktoś jest już zainteresowany.",
  },
  Applications: {
    name: "Aplikacje",
    description:
      "Portale klienta, panele dla pracowników, logowanie, bazy danych i integracje, które łączą je z narzędziami, których już używasz.",
  },
  "Test automation": {
    name: "Testy automatyczne",
    description:
      "Testy Playwright dla tych części, których awaria kosztuje Cię pieniądze. Uruchamiają się automatycznie przy każdej zmianie, w Twojej aplikacji albo w naszej.",
  },
  "Care & hosting": {
    name: "Opieka i hosting",
    description:
      "Aktualizacje, monitorowanie, kopie zapasowe i człowiek, który odbiera telefon. Trzy plany miesięczne, rezygnacja w dowolnym momencie.",
  },
};

export const capabilitiesPl: Capability[] = capabilities.map((c) => ({
  ...c,
  ...must(capabilityCopy, c.name, "capability"),
}));

/** A service row's Polish name, and its shorter footer label if it has one. */
const serviceCopy: Record<string, { name: string; footerLabel?: string }> = {
  "Website design and build": {
    name: "Projekt i budowa strony",
    footerLabel: "Strony internetowe",
  },
  "Logo and brand identity": {
    name: "Logo i identyfikacja marki",
    footerLabel: "Branding",
  },
  "Business listings setup": {
    name: "Profile firmy w internecie",
    footerLabel: "Profile firmy",
  },
  "Lead capture & follow-up": {
    name: "Obsługa zapytań i przypomnienia",
    footerLabel: "Obsługa zapytań",
  },
  "QR codes and landing pages": {
    name: "Kody QR i strony docelowe",
    footerLabel: "Marketing QR",
  },
  "Hosting and care": { name: "Hosting i opieka" },
  "Custom applications and portals": {
    name: "Aplikacje i portale na zamówienie",
    footerLabel: "Aplikacje",
  },
  "Automation & integrations": {
    name: "Automatyzacja i integracje",
    footerLabel: "Automatyzacja",
  },
  "Data health check": {
    name: "Kontrola jakości danych",
    footerLabel: "Kontrola danych",
  },
  "Playwright test automation": {
    name: "Testy automatyczne Playwright",
    footerLabel: "Testy Playwright",
  },
  "Platform assessment": {
    name: "Ocena platformy",
    footerLabel: "Ocena platformy",
  },
  "Ongoing engineering": { name: "Stałe wsparcie programistyczne" },
};

/** Polish name and footer label for an English service row name. */
export function servicePl(englishName: string) {
  return must(serviceCopy, englishName, "service row");
}

const pathCopy: Record<
  PathId,
  Pick<ServicePath, "eyebrow" | "title" | "blurb" | "cta">
> = {
  grow: {
    eyebrow: "Ścieżka 01 - mała firma",
    title: "Rozwiń moją firmę",
    blurb:
      "Klienci muszą Cię znaleźć, zaufać Ci i zadzwonić. Budujemy cały ten łańcuch, nie tylko stronę.",
    cta: "Zobacz, co obejmuje",
  },
  platform: {
    eyebrow: "Ścieżka 02 - platformy",
    title: "Zbuduj moją platformę",
    blurb:
      "Twoi klienci muszą się zalogować, zrobić coś konkretnego i wracać. To jest oprogramowanie i buduje się je inaczej.",
    cta: "Umów rozmowę techniczną",
  },
};

/**
 * The two paths in Polish. `includedWith` keeps its English value: it is
 * only ever tested for being set, never shown.
 */
export const pathsPl: ServicePath[] = paths.map((p) => ({
  ...p,
  ...pathCopy[p.id],
  services: p.services.map((s) => ({ ...s, ...servicePl(s.name) })),
}));

const proofCopy: Record<string, { figure: string; note: string }> = {
  "1": {
    figure: "1",
    note: "Osoba, która odbiera, gdy dzwonisz. Zawsze ta sama",
  },
  "20 yrs": {
    figure: "20 lat",
    note: "W branży technologicznej - ostatnie dziesięć to budowa oprogramowania, także dla firmy z listy Fortune 5",
  },
  "100%": {
    figure: "100%",
    note: "Kroków, które przynoszą Ci pieniądze, testowanych automatycznie",
  },
  "< 1s": {
    figure: "< 1 s",
    note: "Docelowy czas ładowania każdej strony, którą budujemy",
  },
};

export const proofPointsPl = proofPoints.map((p) =>
  must(proofCopy, p.figure, "proof point"),
);

export const workTeaserPl = {
  eyebrow: "Realizacje",
  title: "Trzynaście działających projektów, a nie trzynaście zrzutów ekranu",
  lede: `Każda strona i aplikacja, którą zbudowaliśmy, działa w internecie i każdą otworzysz stąd w nowej karcie. ${countWord(forSaleCount, PL_COUNTS)} z nich to gotowe strony, które możesz kupić w całości, razem z nazwą firmy.`,
  cta: "Zobacz wszystkie trzynaście",
};

/** The two lines of a project card, by project id. Names stay as they are. */
const projectCopy: Record<string, Pick<WorkProject, "kind" | "hook">> = {
  "front-street": {
    kind: "Salon i spa",
    hook: "Ceny na stronie, tam gdzie powinny być ceny salonu.",
  },
  kreworx: {
    kind: "Obsługa ekip w terenie",
    hook: "Zlecenia, ekipy, klienci i rozliczenia, bez podkładki z kartkami.",
  },
  sealmark: {
    kind: "Podpisywanie dokumentów",
    hook: "Podpisywanie, przy którym Twój dokument nigdzie nie jest wysyłany.",
  },
  goodtoload: {
    kind: "Jakość danych",
    hook: "Na chwilę, gdy ktoś daje Ci plik CSV i przysięga, że jest czysty.",
  },
  claritas: {
    kind: "Testy automatyczne",
    hook: "Testy end-to-end dla ludzi, którzy nie mieszkają w terminalu.",
  },
  "release-sentinel": {
    kind: "Bramka jakości wydań",
    hook: "Ocenia, czy wersję można wdrożyć, i uzasadnia werdykt.",
  },
  // The four below appear on the town pages rather than the home page.
  "good-build": {
    kind: "Budownictwo mieszkaniowe",
    hook: "Strona firmy budowlanej, która nie zaczyna się od stockowego zdjęcia kasku na biurku.",
  },
  "front-yard-famous": {
    kind: "Dekoracje na uroczystości",
    hook: "Ogromne litery na trawniku, porządnie sprzedawane.",
  },
  provisio: {
    kind: "Rezerwacja wizyt",
    hook: "Rezerwacje dla ludzi, którzy sprzedają swój czas, a nie rzeczy.",
  },
  certaops: {
    kind: "Panel operacyjny",
    hook: "Każde zapytanie, od pierwszego dzwonka do ostatniej faktury.",
  },
  // Home page and showcase.
  "fade-to-gold": {
    kind: "Filmy i fotografia ślubna",
    hook: "Strona przechodzi w złoto, jak ostatnie ujęcie filmu ślubnego.",
  },
  "blush-hour": {
    kind: "Studio makijażu i fryzur",
    hook: "Poranek ślubu zaplanowany co do minuty.",
  },
};

/** A project with its card lines in Polish. */
export function projectPl(project: WorkProject): WorkProject {
  return { ...project, ...must(projectCopy, project.id, "project") };
}

/** quote.ts's words, in Polish. Same promise, same three terms. */
export const quotePl = {
  included: "W cenie strony internetowej",
  smallJobs:
    "Od prostej strony typu one-page po pełną platformę - każdą wycenę dopasowujemy do zlecenia.",
  promise:
    "Powiedz nam, czego potrzebujesz. W ciągu jednego dnia roboczego dostaniesz stałą wycenę, bez zobowiązań.",
  terms: ["Stała cena", "W jeden dzień roboczy", "Bez zobowiązań"],
};
