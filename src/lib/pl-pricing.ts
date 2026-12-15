/**
 * The pricing page in both languages.
 *
 * The English lists stay in site.ts, where the rest of the site reads them;
 * the page's own words, which used to live in the page file, are here beside
 * their Polish twins. Plan names stay as they are in Polish: they are the
 * names on the quote and in the agreement, and a client should see the same
 * word in all three places.
 */

import { sameShape, type Widen } from "@/lib/pl-shape";
import { quotePl } from "@/lib/pl";
import { QUOTE_PROMISE, SMALL_JOBS } from "@/lib/quote";
import {
  carePlans,
  pricingFactors,
  pricingFaqs,
  pricingPrinciples,
} from "@/lib/site";

export const carePlansPl: Widen<typeof carePlans> = [
  {
    name: "Essential",
    forWho: "Strona firmowa, która ma działać i być aktualna",
    includes: [
      "Hosting, SSL i natychmiastowy powrót do poprzedniej wersji, jeśli aktualizacja coś zepsuje",
      "Monitorowanie dostępności",
      "Aktualizacje bezpieczeństwa i zależności",
      "Drobne zmiany tekstów i zdjęć",
      "Wsparcie mailowe, odpowiedź w ciągu dwóch dni roboczych",
    ],
  },
  {
    name: "Growth",
    forWho: "Strona, która zmienia się razem z firmą",
    includes: [
      "Wszystko z planu Essential",
      "Aktualizacje treści i nowe podstrony w razie potrzeby",
      "Comiesięczna notatka o ruchu i zapytaniach",
      "Aktualny Profil Firmy w Google",
      "Priorytetowa odpowiedź, tego samego dnia roboczego",
    ],
    featured: true,
  },
  {
    name: "Care+",
    forWho: "Strona albo aplikacja, która codziennie wykonuje prawdziwą pracę",
    includes: [
      "Wszystko z planu Growth",
      "Stałe ulepszenia, a nie tylko poprawki",
      "Kwartalny przegląd tego, co działa, a co nie",
      "Utrzymanie testów automatycznych, tam gdzie to ma sens",
      "Bezpośredni kontakt, odpowiedź tego samego dnia",
    ],
  },
];

export const pricingPrinciplesPl: Widen<typeof pricingPrinciples> = [
  {
    title: "Stała cena wszędzie, gdzie da się ją ustalić",
    body: "Większość jasno określonych projektów dostaje kwotę przed rozpoczęciem pracy i ta kwota się nie zmienia, chyba że zmienisz to, o co prosisz. Prace bez wyraźnego końca dostają stawkę i uzgodniony limit zamiast licznika, który bije bez przerwy.",
  },
  {
    title: "Zbudowane dla Ciebie, więc wycenione dla Ciebie",
    body: "Każdą stronę i aplikację piszemy dla konkretnej firmy, a nie wrzucamy do szablonu. Pięciostronicowa strona dla firmy ogrodniczej i dla kancelarii prawnej to nie ta sama praca, więc nie ta sama cena. Cenę dla swojej firmy dostajesz na piśmie w ciągu jednego dnia roboczego.",
  },
  {
    title: "Strona i domena należą do Ciebie",
    body: "Plany opieki są miesięczne. Strona, domena, treści i Twoje profile w Google, na Facebooku i w innych serwisach należą do Ciebie od pierwszego dnia. Odejście to kwestia skierowania DNS gdzie indziej, a nie negocjowania, czy ktoś Cię wypuści.",
  },
];

export const pricingFactorsPl: Widen<typeof pricingFactors> = [
  { factor: "Liczba podstron", effect: "Proporcjonalny" },
  { factor: "Czy teksty i zdjęcia już istnieją", effect: "Duży" },
  { factor: "Projekt od zera czy dopasowanie układu", effect: "Duży" },
  { factor: "Logowanie, bazy danych albo płatności", effect: "Duży" },
  {
    factor: "Integracje z narzędziami, których już używasz",
    effect: "Umiarkowany",
  },
  { factor: "Testy automatyczne", effect: "Umiarkowany" },
  { factor: "Przeniesienie treści ze starej strony", effect: "Umiarkowany" },
  { factor: "Jak szybko tego potrzebujesz", effect: "Umiarkowany" },
];

export const pricingFaqsPl: Widen<typeof pricingFaqs> = [
  {
    q: "Czy małe zlecenie jest warte Waszego czasu?",
    a: "Tak. Od prostej strony typu one-page po pełną platformę, każdą wycenę dopasowujemy do zlecenia, a wiele dobrych relacji zaczyna się od czegoś małego.",
  },
  {
    q: "Czy prośba o wycenę do czegoś mnie zobowiązuje?",
    a: "Nie. Wycena jest bezpłatna i bez zobowiązań. Jeśli Ci nie odpowiada, na tym koniec i nikt nie będzie Cię nagabywał.",
  },
  {
    q: "Dlaczego nie ma cennika?",
    a: "Bo nic tutaj nie pochodzi z półki. Każdą stronę i aplikację budujemy dla konkretnej firmy, więc cennik albo zawyżałby ceny małych zleceń, albo zaniżał duże. Powiedz nam, czego potrzebujesz, a w ciągu jednego dnia roboczego dostaniesz na piśmie stałą cenę za swoje zlecenie.",
  },
  {
    q: "Czy można płacić etapami?",
    a: "Tak. Zwykle zaliczka na start, a reszta przy uruchomieniu. Większe projekty dzielimy na etapy, więc płatności nigdy nie wyprzedzają znacząco tego, co już zostało dostarczone.",
  },
  {
    q: "Jak właściwie płacę?",
    a: "Fakturę dostajesz mailem, z linkiem do zapłaty przelewem albo kartą. Nie trzeba zakładać konta ani logować się do żadnego portalu. Termin płatności to czternaście dni od daty na fakturze, a plany opieki są rozliczane co miesiąc z tej samej karty albo konta.",
  },
  {
    q: "Czego cena nie obejmuje?",
    a: "Rejestrację domeny, subskrypcje zewnętrznych usług, zdjęcia stockowe, druk tablic i budżet reklamowy opłacasz bezpośrednio. Nic nie jest po cichu doliczane z marżą.",
  },
  {
    q: "Czy opłata za ocenę przepada, jeśli nie pójdę dalej?",
    a: "Nie. Zostają Ci wnioski i lista priorytetów, napisane tak, żeby mógł na ich podstawie działać inny programista. Jeśli zdecydujesz się iść dalej z nami, opłata zalicza się na poczet budowy.",
  },
  {
    q: "Czy pracujecie przy napiętych budżetach?",
    a: "Czasem, jeśli zakres odpowiednio się zmniejszy. Nie będziemy natomiast po cichu iść na skróty, żeby zmieścić się w kwocie - powiemy Ci, co da się zrobić za mniejszy budżet i czego on nie obejmie.",
  },
];

sameShape(carePlans, carePlansPl, "carePlansPl");
sameShape(pricingPrinciples, pricingPrinciplesPl, "pricingPrinciplesPl");
sameShape(pricingFactors, pricingFactorsPl, "pricingFactorsPl");
sameShape(pricingFaqs, pricingFaqsPl, "pricingFaqsPl");

/** The page's own words. */
export const pricingWords = {
  en: {
    metaTitle: "Pricing: how we quote",
    metaDescription:
      "No price list, because no two businesses need the same thing. Every website and application is built for the business it is for. Tell us what you need and get a fixed quote within one business day, with no obligation.",
    heroEyebrow: "Fixed quotes, not a price list",
    heroTitle: "Priced for your business, not a package.",
    heroLede: `Every site and application here is built from scratch for the business it is for, not dropped into a template. So instead of a price list, you get a fixed price for your job. ${SMALL_JOBS}`,
    quoteCta: "Get your fixed quote →",
    call: "Call",
    howEyebrow: "How this works",
    howTitle: "Three things worth knowing",
    stepsEyebrow: "How a quote works",
    stepsTitle: "From first message to a fixed price, in a day",
    steps: [
      {
        title: "Tell us what you need",
        body: "A few lines on the form, or a call. No questionnaire, nothing to prepare.",
      },
      {
        title: "A short, free conversation",
        body: "Fifteen minutes or so, to understand the job. We ask, you decide. No pressure, no pitch.",
      },
      {
        title: "Your fixed quote, within a day",
        body: "In writing, within one business day. It does not move unless you change what you asked for.",
      },
      {
        title: "We build it, then keep it working",
        body: "You see it before it goes live. After launch, a monthly care plan if you want one, and never if you do not.",
      },
    ],
    includes: "What this includes →",
    quote: "Get a quote →",
    quoteFor: (name: string) => `Get a quote for ${name}`,
    careEyebrow: "Monthly care",
    careTitle: "The part that keeps working after launch",
    careBody:
      "Three monthly plans, sized to how much your site changes. Month to month, cancel whenever. A site nobody maintains is a liability within a year - this is the difference between a site you own and a site you inherit problems from.",
    mostChosen: "Most chosen",
    careCalloutHeading:
      "Not sure which plan fits? Ask, and we'll tell you straight.",
    careCalloutBody:
      "Even if the answer is the smallest one. The monthly price comes with your quote, fixed, and you can change plans or cancel whenever.",
    factorsEyebrow: "What moves the number",
    factorsTitle: "Why two similar jobs quote differently",
    factorsBody:
      "The single biggest factor is usually the least technical one: whether your words and photographs already exist. A business that arrives with both often pays noticeably less.",
    faqEyebrow: "Questions about money",
    faqTitle: "The ones people feel rude asking",
    closingTitle: "Get your number.",
    closingBody: QUOTE_PROMISE,
  },
  pl: {
    metaTitle: "Wycena: jak liczymy ceny",
    metaDescription:
      "Nie ma cennika, bo żadne dwie firmy nie potrzebują tego samego. Każdą stronę i aplikację budujemy dla konkretnej firmy. Powiedz nam, czego potrzebujesz, a w ciągu jednego dnia roboczego dostaniesz stałą wycenę, bez zobowiązań.",
    heroEyebrow: "Stałe wyceny, a nie cennik",
    heroTitle: "Cena dla Twojej firmy, a nie pakiet z półki.",
    heroLede: `Każdą stronę i aplikację budujemy od zera dla konkretnej firmy, a nie wrzucamy do szablonu. Dlatego zamiast cennika dostajesz stałą cenę za swoje zlecenie. ${quotePl.smallJobs}`,
    quoteCta: "Zapytaj o stałą wycenę →",
    call: "Zadzwoń",
    howEyebrow: "Jak to działa",
    howTitle: "Trzy rzeczy, które warto wiedzieć",
    stepsEyebrow: "Jak powstaje wycena",
    stepsTitle: "Od pierwszej wiadomości do stałej ceny w jeden dzień",
    steps: [
      {
        title: "Powiedz nam, czego potrzebujesz",
        body: "Kilka zdań w formularzu albo telefon. Bez ankiet i bez przygotowań.",
      },
      {
        title: "Krótka, bezpłatna rozmowa",
        body: "Mniej więcej piętnaście minut, żeby zrozumieć zlecenie. My pytamy, Ty decydujesz. Bez presji i bez zobowiązań.",
      },
      {
        title: "Stała wycena w jeden dzień",
        body: "Na piśmie, w ciągu jednego dnia roboczego. Nie zmienia się, chyba że zmienisz to, o co prosisz.",
      },
      {
        title: "Budujemy, a potem pilnujemy, żeby działało",
        body: "Widzisz stronę, zanim trafi do sieci. Po starcie miesięczny plan opieki, jeśli go chcesz, i żadnego, jeśli nie chcesz.",
      },
    ],
    includes: "Co obejmuje →",
    quote: "Wycena →",
    quoteFor: (name: string) => `Zapytaj o wycenę: ${name}`,
    careEyebrow: "Opieka miesięczna",
    careTitle: "To, co sprawia, że strona działa po starcie",
    careBody:
      "Trzy plany miesięczne, dopasowane do tego, jak często zmienia się Twoja strona. Z miesiąca na miesiąc, rezygnujesz, kiedy chcesz. Strona, o którą nikt nie dba, w ciągu roku staje się problemem - to różnica między stroną, którą posiadasz, a stroną, po której dziedziczysz kłopoty.",
    mostChosen: "Najczęściej wybierany",
    careCalloutHeading:
      "Nie wiesz, który plan pasuje? Zapytaj, powiemy wprost.",
    careCalloutBody:
      "Nawet jeśli odpowiedź brzmi: ten najmniejszy. Stałą cenę miesięczną dostajesz razem z wyceną, a plan możesz zmienić albo z niego zrezygnować, kiedy chcesz.",
    factorsEyebrow: "Co wpływa na cenę",
    factorsTitle: "Dlaczego dwa podobne zlecenia mają różne wyceny",
    factorsBody:
      "Największy wpływ ma zwykle to, co najmniej techniczne: czy Twoje teksty i zdjęcia już istnieją. Firma, która przychodzi z jednym i drugim, często płaci wyraźnie mniej.",
    faqEyebrow: "Pytania o pieniądze",
    faqTitle: "Te, o które ludziom głupio zapytać",
    closingTitle: "Poznaj swoją cenę.",
    closingBody: quotePl.promise,
  },
};
