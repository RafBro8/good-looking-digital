/**
 * The Grow and Platform pages in Polish: the words in site.ts's pathContent,
 * plus the blocks each page adds below the shared layout.
 *
 * featureHref keeps its English path on purpose. Links are built from the
 * English address and pointed at the Polish twin by localizedHref, so the
 * QR link lands on the Polish QR page without this file knowing its slug.
 */

import { sameShape, type Widen } from "@/lib/pl-shape";
import { pathContent, stack, type PathId, type PathPage } from "@/lib/site";

export const pathContentPl: Record<PathId, PathPage> = {
  grow: {
    metaTitle: "Strony internetowe i marketing dla małych firm",
    metaDescription:
      "Strony internetowe, branding, profile firmy w Google, na Facebooku, Instagramie, Yelpie i Nextdoorze, marketing z kodami QR i hosting dla małych firm w całym Chicagoland i poza nim.",
    heroTitle: "Niech Cię znajdą. Niech dzwonią.",
    heroLede:
      "Potrzebujesz, żeby telefon dzwonił. Budujemy wszystko, co do tego prowadzi - stronę, wizytówkę w Google, tablice na trawniku i system, który wyłapuje każde zapytanie.",
    processTitle: "Jak to działa",
    process: [
      {
        title: "Dwadzieścia minut rozmowy",
        body: "Czym się zajmujesz i kto ma do Ciebie dzwonić. Jeśli do siebie nie pasujemy, usłyszysz to w tej rozmowie, a nie po fakturze.",
      },
      {
        title: "Projekt i budowa",
        body: "Widzisz stronę, zanim powstanie, i jeszcze raz, zanim trafi do sieci. Twoje słowa i Twoje ceny, napisane tak, jak mówisz o nich klientowi na jego podjeździe.",
      },
      {
        title: "Start",
        body: "Strona działa pod Twoją domeną i pojawia się, gdy ktoś w pobliżu szuka tego, czym się zajmujesz. Kody QR dostajesz jako skalowalne pliki, gotowe dla tego, kto robi Twoje tablice.",
      },
      {
        title: "Opieka",
        body: "Strona działa dalej, a gdy coś się zepsuje, odbiera jedna osoba - ta sama, która ją zbudowała. Rezygnujesz, kiedy chcesz.",
      },
    ],
    featureEyebrow: "To, co większość pomija",
    featureTitle: "Tablica na trawniku, która naprawdę coś robi",
    featureBody:
      "Większość tablic kończy się na numerze telefonu, pod który nikt nie dzwoni. Projektujemy kod i stronę, którą on otwiera, więc sąsiad z chodnika staje się zapytaniem w Twojej kieszeni, zanim zdąży odejść.",
    featurePoints: [
      "Kod QR jako skalowalny plik, na tablice, naklejki, ulotki albo samochód",
      "Otwiera stronę zbudowaną pod jedną ofertę, a nie Twoją stronę główną",
      "Wiesz, która tablica przyniosła który telefon",
    ],
    featureHref: "/services/qr-signage",
    faqs: [
      {
        q: "Czy strona należy do mnie?",
        a: "Tak. Strona, domena i treści należą do Ciebie. Jeśli kiedyś odejdziesz, zabierasz je ze sobą - nikt ich nie przetrzymuje i nie ma opłaty za eksport.",
      },
      {
        q: "Do kogo należą profile w Google, na Facebooku i w innych serwisach?",
        a: "Do Ciebie, zawsze, i od początku są zakładane na Ciebie. Good Looking Digital dostaje dostęp potrzebny do wykonania pracy i nic więcej. Jeśli przestaniemy współpracować, zostają Ci profile, opinie i cała historia.",
      },
      {
        q: "Czy mogę samodzielnie zmieniać teksty?",
        a: "Tak, i nigdy nie zapłacisz za to miesięcznej opłaty. Większe zmiany po prostu nam przesyłasz i zwykle są gotowe w tym samym tygodniu.",
      },
      {
        q: "Ile to trwa?",
        a: "Zwykła strona firmowa to najczęściej dwa do czterech tygodni od pierwszej rozmowy, a większość tego czasu to czekanie na zdjęcia i teksty, a nie sama budowa.",
      },
      {
        q: "Czym dokładnie jest pozyskiwanie zapytań?",
        a: "Wszystkim, co dzieje się, gdy ktoś jest już zainteresowany: formularzem, bazą danych za nim, powiadomieniem, które dociera do Ciebie w kilka sekund, potwierdzeniem dla klienta i przypomnieniem, jeśli nikt do niego nie oddzwonił. To nie jest reklama - nie sprawiamy, że zapytania się pojawiają, tylko pilnujemy, żeby żadne nie przepadło.",
      },
      {
        q: "Prowadzicie reklamy na Facebooku albo w Google?",
        a: "Na razie nie. Porządnie zakładamy Twoje profile i budujemy strony, na które kierowałyby reklamy, ale zarządzania budżetem reklamowym jeszcze się nie podejmujemy. Jeśli tego właśnie teraz potrzebujesz, powiemy Ci to wprost, zamiast uczyć się na Twoim budżecie.",
      },
    ],
    ctaTitle: "Powiedz nam, co Twoja firma ma robić.",
    ctaBody:
      "Opisz, czym się zajmujesz i kto ma do Ciebie dzwonić. Dostaniesz plan i cenę, a nie broszurę.",
    ctaLabel: "Zacznij projekt",
  },
  platform: {
    metaTitle: "Aplikacje na zamówienie, integracje i testy automatyczne",
    metaDescription:
      "Portale klienta, aplikacje internetowe na zamówienie, automatyzacja procesów, integracje API i testy end-to-end w Playwright dla firm, którym sama strona już nie wystarcza.",
    heroTitle: "Wdróż. A potem utrzymaj w działaniu.",
    heroLede:
      "Portale, panele, integracje i automatyczne testy, dzięki którym możesz wdrażać zmiany nawet w piątek. Także w aplikacjach, których nie zbudowaliśmy.",
    processTitle: "Jak współpracujemy",
    process: [
      {
        title: "Ocena",
        body: "Płatny przegląd w stałej cenie tego, co już masz - architektury, kluczowych procesów, wydajności, dostępności, pokrycia testami i długu technicznego - zakończony listą priorytetów. Niskie ryzyko, a opłata zalicza się na poczet budowy, jeśli zdecydujesz się iść dalej.",
      },
      {
        title: "Zakres i cena",
        body: "Stały zakres i stała cena wszędzie tam, gdzie pozwala na to praca. Gdy naprawdę nie da się ich ustalić z góry, dostajesz stawkę i uzgodniony limit zamiast licznika bez końca.",
      },
      {
        title: "Budowa etapami",
        body: "Działające oprogramowanie, które możesz przeklikać, a nie raporty o postępach. Od pierwszego tygodnia wdrażane na środowisko podglądowe, więc nikt nie musi zgadywać, co powstaje.",
      },
      {
        title: "Wsparcie",
        body: "Stała współpraca obejmująca zmiany, monitorowanie i utrzymanie testów - prowadzona przez osobę, która to napisała, a nie przez tego, kto akurat ma wolny tydzień. Albo czyste przekazanie Twojemu zespołowi, z dokumentacją, co jest równie dobrym wyjściem i nikt nie traktuje go jak porażki.",
      },
    ],
    featureEyebrow: "Dlaczego to dalej działa",
    featureTitle: "Testowane jak oprogramowanie, bo to jest oprogramowanie",
    featureBody:
      "Większość agencji oddaje aplikację i liczy, że będzie działać. My piszemy testy automatyczne dla procesów, których awaria kosztuje Cię pieniądze, i uruchamiamy je przy każdej zmianie - dzięki temu zepsutą płatność wyłapie CI, a nie zgłosi ją Twój klient.",
    featurePoints: [
      "Automatyczne testy Playwright dla najważniejszych funkcji - logowania, płatności, rezerwacji i uprawnień",
      "Na wielu przeglądarkach: Chromium, Firefox i WebKit",
      "Testy uruchamiają się automatycznie po każdej zmianie w kodzie",
      "Także w aplikacjach, których nie zbudowaliśmy",
    ],
    faqs: [
      {
        q: "Czy możecie pracować nad aplikacją, której nie zbudowaliście?",
        a: "Tak, i to jedno z częstszych zleceń. Testy automatyczne w szczególności nie wymagają, żebyśmy to my napisali aplikację - często jest wręcz odwrotnie, bo świeże oko widzi założenia, których pierwotny zespół już nie zauważa.",
      },
      {
        q: "W jakich technologiach pracujecie?",
        a: "TypeScript i JavaScript z React, Next.js i Angularem na froncie; Node i Express albo Java i Spring Boot na backendzie; SQL i MongoDB do danych. Playwright i Cypress do testów end-to-end, Vitest, Jest i React Testing Library do testów jednostkowych, JUnit i Rest Assured po stronie Javy. Wdrożenia na AWS, Google Cloud albo Pivotal Cloud Foundry, z Dockerem, Kubernetesem i Jenkinsem albo GitHub Actions. Dziesięć lat doświadczenia, także dla firmy z listy Fortune 5 - a nie studio graficzne, które trudną część zleca podwykonawcy.",
      },
      {
        q: "Co właściwie obejmuje automatyzacja?",
        a: "Automatyzację procesów i integracje API między systemami, których już używasz: przenoszenie danych między nimi, wysyłanie powiadomień i usuwanie powtarzalnych ręcznych kroków. Nie obejmuje automatyzacji desktopowej ani robotycznej (RPA) starego oprogramowania, której się nie podejmujemy.",
      },
      {
        q: "Stała cena czy stawka godzinowa?",
        a: "Stała cena wszędzie tam, gdzie da się określić zakres, czyli przy większości jasno zdefiniowanych projektów. Prace wymagające dużo rozpoznania albo bez wyraźnego końca wyceniamy stawką z uzgodnionym limitem.",
      },
    ],
    ctaTitle: "Zacznij od oceny.",
    ctaBody:
      "Przegląd w stałej cenie tego, co masz, z listą priorytetów, co z tym zrobić. Opłata zalicza się na poczet budowy, jeśli zdecydujesz się iść dalej.",
    ctaLabel: "Zamów ocenę",
  },
};

sameShape(pathContent, pathContentPl, "pathContentPl");

/** The shared layout's own words, in both languages. */
export const pathLayoutWords = {
  en: {
    call: "Call",
    switchTo: {
      grow: "I need software instead",
      platform: "I need a website instead",
    },
    getEyebrow: "What you get",
    getTitle: {
      grow: "Everything that makes people call you",
      platform: "What we build",
    },
    getBody:
      "Take one piece or all of it: nothing here is a package you have to take whole. Every one is built for your business rather than fitted from a template, so each gets its own fixed quote.",
    quote: "Get a quote →",
    quoteFor: (name: string) => `Get a quote for ${name}`,
    calloutHeading: {
      grow: "What would yours cost? Ask. It takes a minute.",
      platform: "Every platform is different. So is every quote.",
    },
    inFull: "How this works, in full →",
    processTitle: {
      grow: "Four steps, and you know where you are in all of them",
      platform: "Four steps, priced so you can stop after any of them",
    },
    faqEyebrow: "Questions people actually ask",
    faqTitle: "The awkward ones, answered up front",
  },
  pl: {
    call: "Zadzwoń",
    switchTo: {
      grow: "Potrzebuję raczej oprogramowania",
      platform: "Potrzebuję raczej strony",
    },
    getEyebrow: "Co dostajesz",
    getTitle: {
      grow: "Wszystko, co sprawia, że ludzie do Ciebie dzwonią",
      platform: "Co budujemy",
    },
    getBody:
      "Możesz zamówić jedną usługę albo połączyć kilka: nic tutaj nie jest pakietem, który trzeba brać w całości. Każdy budujemy pod Twoją firmę, a nie dopasowujemy z szablonu, więc każdy dostaje własną stałą wycenę.",
    quote: "Wycena →",
    quoteFor: (name: string) => `Zapytaj o wycenę: ${name}`,
    calloutHeading: {
      grow: "Ile by to u Ciebie kosztowało? Zapytaj. To zajmie minutę.",
      platform: "Każda platforma jest inna. Każda wycena też.",
    },
    inFull: "Jak to działa, w całości →",
    processTitle: {
      grow: "Cztery kroki, a Ty w każdym wiesz, na jakim etapie jesteś",
      platform:
        "Cztery kroki, wycenione tak, żeby można było zatrzymać się po każdym z nich",
    },
    faqEyebrow: "Pytania, które ludzie naprawdę zadają",
    faqTitle: "Te niezręczne, z odpowiedzią z góry",
  },
};

/** The block /grow adds: where we work. */
export const growExtraWords = {
  en: {
    eyebrow: "Where we work",
    title: "Close enough to shake your hand",
    body: "Being local matters for this kind of work. We can meet at your shop, see the job for ourselves, and walk your signage through with you. Plenty of clients are further afield and that works fine too - but if you are nearby, you get a person rather than a ticket queue.",
    more: "and surrounding Chicagoland",
  },
  pl: {
    eyebrow: "Gdzie pracujemy",
    title: "Na tyle blisko, żeby podać Ci rękę",
    body: "Przy takiej pracy lokalność ma znaczenie. Możemy spotkać się w Twojej firmie, zobaczyć wszystko na miejscu i razem przejść przez Twoje tablice. Wielu klientów jest dalej i to też działa bez problemu - ale jeśli jesteś w pobliżu, dostajesz człowieka, a nie kolejkę zgłoszeń.",
    more: "i okolice Chicagoland",
  },
};

/** The blocks /platform adds: the test run, the stack, the assessment. */
export const platformExtraWords = {
  en: {
    runEyebrow: "A real run",
    runTitle: "This is what gets handed over",
    runBody:
      "You get tests that run, not a report full of percentages. Every time the code changes they run again, and each one is named after something your business actually does, like booking a job or taking a payment. When one fails, you know what stopped working and who it affects.",
    stackEyebrow: "What we work in",
    stackTitle: "Ten years of it, including for a Fortune 5 company",
    stackBody:
      "Listed so you can check for a match before spending a call on it. If your stack is not here, say so - adjacent is often fine, and we will tell you when it is not.",
    entryEyebrow: "The entry point",
    entryTitle: "Start with an assessment, not a contract",
    entryBody:
      "Handing a stranger a large build is a lot to ask. An assessment is fixed-price, takes about a week, and ends with a prioritised list you own - whether or not you hire us to act on it. If you do, the fee credits toward the work.",
    scope: [
      "Architecture and data model",
      "Critical user workflows",
      "Mobile and responsive behaviour",
      "Performance and load times",
      "Accessibility",
      "Existing test coverage",
      "Deployment and release process",
      "Security considerations",
      "Technical debt, ranked by cost",
    ],
    terms:
      "Fixed price, quoted up front · roughly one week · credited toward the build",
  },
  pl: {
    runEyebrow: "Prawdziwe uruchomienie",
    runTitle: "To właśnie przekazujemy",
    runBody:
      "Dostajesz testy, które działają, a nie raport pełen procentów. Uruchamiają się ponownie przy każdej zmianie w kodzie, a każdy nazywa się tak, jak coś, co Twoja firma naprawdę robi, na przykład rezerwacja zlecenia albo przyjęcie płatności. Gdy któryś nie przejdzie, wiesz, co przestało działać i kogo to dotyczy.",
    stackEyebrow: "W czym pracujemy",
    stackTitle: "Dziesięć lat doświadczenia, także dla firmy z listy Fortune 5",
    stackBody:
      "Wypisujemy je, żeby dopasowanie można było sprawdzić jeszcze przed rozmową. Jeśli Twojej technologii tu nie ma, powiedz - pokrewna często wystarczy, a jeśli nie, powiemy Ci o tym.",
    entryEyebrow: "Punkt wejścia",
    entryTitle: "Zacznij od oceny, a nie od umowy",
    entryBody:
      "Trudno oczekiwać, że powierzysz duży projekt komuś obcemu. Ocena ma stałą cenę, trwa mniej więcej tydzień i kończy się listą priorytetów, która należy do Ciebie - niezależnie od tego, czy zatrudnisz nas do jej realizacji. Jeśli tak, opłata zalicza się na poczet pracy.",
    scope: [
      "Architektura i model danych",
      "Kluczowe procesy użytkowników",
      "Działanie na telefonach i różnych ekranach",
      "Wydajność i czas ładowania",
      "Dostępność",
      "Obecne pokrycie testami",
      "Proces wdrażania i wydawania wersji",
      "Kwestie bezpieczeństwa",
      "Dług techniczny, uszeregowany według kosztu",
    ],
    terms:
      "Stała cena, podana z góry · mniej więcej tydzień · zaliczana na poczet budowy",
  },
};

sameShape(growExtraWords.en, growExtraWords.pl, "growExtraWords");
sameShape(platformExtraWords.en, platformExtraWords.pl, "platformExtraWords");

/**
 * The stack in Polish. Product names stay as they are; only the group names
 * and the few items that are words rather than names are translated.
 */
const stackGroupPl: Record<(typeof stack)[number]["group"], string> = {
  "Front end": "Frontend",
  "Back end": "Backend",
  Data: "Dane",
  Quality: "Jakość",
  Delivery: "Wdrażanie",
  Cloud: "Chmura",
  "Working in your environment": "Praca w Twoim środowisku",
};

const stackItemPl: Record<string, string> = {
  "REST APIs": "REST API",
  "Pull request workflow": "Praca z pull requestami",
};

export const stackPl: Widen<typeof stack> = stack.map((group) => ({
  group: stackGroupPl[group.group],
  items: group.items.map((item) => stackItemPl[item] ?? item),
}));
