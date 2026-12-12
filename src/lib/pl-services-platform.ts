import type { ServiceCopy } from "@/lib/pl-services";

/**
 * The four Platform service pages in Polish, keyed by English slug. Kept as
 * short as the English: these are read by someone checking for a match, and
 * padding loses that reader in any language. Technical terms that a Polish
 * developer uses in English (CI, pull request, repozytorium) stay that way.
 */
export const platformServicesPl: Record<string, ServiceCopy> = {
  "custom-software": {
    metaTitle: "Oprogramowanie na zamówienie",
    metaDescription:
      "Aplikacje internetowe, portale dla klientów i panele dla pracowników budowane przez jednego doświadczonego programistę. TypeScript, React, Next.js, Angular, Node, Java i Spring Boot. Stała cena wszędzie tam, gdzie pozwala na to zakres.",
    eyebrow: "Aplikacje",
    title: "Oprogramowanie na zamówienie",
    lede: "Moment, w którym strona internetowa przestaje wystarczać: ludzie muszą się zalogować, zrobić coś, co zmienia dane, i wrócić jutro, oczekując, że wszystko nadal tam jest. Portale, panele, narzędzia wewnętrzne i integracje, które łączą je z tym, czego już używasz.",
    included: [
      {
        title: "Jeden programista od początku do końca",
        body: "Od schematu bazy danych po ostatni piksel, przez osobę, która odebrała pierwszy telefon. Nic nie przechodzi między trzema firmami, więc nic nie wpada w lukę między nimi.",
      },
      {
        title: "Działające oprogramowanie, a nie raporty z postępu",
        body: "Wdrożone na środowisko podglądowe od pierwszego tygodnia. Klikasz w to, co już istnieje, zamiast czytać o tym, co jest zaplanowane.",
      },
      {
        title: "Stała cena wszędzie tam, gdzie pozwala zakres",
        body: "Większość określonych projektów dostaje kwotę przed rozpoczęciem pracy. Gdzie zakresu naprawdę nie da się ustalić, dostajesz stawkę i uzgodniony limit, a nie otwarty licznik.",
      },
      {
        title: "Przekazanie to normalne zakończenie",
        body: "Dokumentacja i czyste przekazanie Twojemu zespołowi to zwykły wynik, a nie porażka. Tak samo stała współpraca. Jedno i drugie wyceniamy uczciwie.",
      },
    ],
    notIncluded: [
      "Praca, która wymaga więcej niż jednej pary rąk - to jeden doświadczony programista, więc zakres musi pasować do tego, co jedna osoba może porządnie dostarczyć",
      "Wszystko, co wymaga dyżurów 24/7. Ta działalność biegnie obok pracy na pełen etat, a terminy, które dostajesz, są uczciwe, a nie optymistyczne",
      "Automatyzacja aplikacji desktopowych i robotyzacja procesów w starym oprogramowaniu",
      "Praca, którą duża agencja naprawdę wykona lepiej - mówimy to w pierwszej rozmowie, a nie po trzech spotkaniach",
    ],
    faqs: [
      {
        q: "W jakich technologiach pracujesz?",
        a: "TypeScript i JavaScript w React, Next.js i Angularze; za nimi Node i Express albo Java i Spring Boot; SQL i MongoDB do danych. Pełna lista, łącznie z chmurą i CI, jest na stronie o platformach.",
      },
      {
        q: "Do kogo należy kod?",
        a: "Do Ciebie, w całości: kod źródłowy, repozytorium i wszystko, co zostało dla Ciebie zbudowane. Bez licencji, bez opłat za stanowisko i bez niczego, co później wymagałoby naszej zgody na zmiany. Jeśli chcesz mieć kod w swojej organizacji na GitHubie od pierwszego commita, to standardowy układ, a nie specjalna prośba.",
      },
      {
        q: "Jesteś jedną osobą. Co, jeśli nie będziesz dostępny?",
        a: "Właściwe pytanie, zanim zatrudni się jednego programistę zamiast firmy. Trzy rzeczy sprawiają, że to bezpieczne: repozytorium jest Twoje od początku, dokumentacja jest częścią dostawy, a nie dodatkiem, a technologie są celowo zwyczajne - TypeScript, React, Node, zwykły SQL - więc inny programista przejmie projekt bez tłumaczenia mu czegokolwiek. Czyste przekazanie to tu normalne zakończenie, a nie porażka.",
      },
      {
        q: "Jak zacząć bez zobowiązania do budowy?",
        a: "Od płatnej oceny za stałą cenę. Wnioski i listę priorytetów zatrzymujesz niezależnie od tego, co postanowisz dalej, a opłata jest zaliczana na poczet budowy, jeśli zdecydujesz się ją zlecić.",
      },
    ],
    related: {
      title: "Zastępujesz arkusze kalkulacyjne albo stary system?",
      body: "Nowe oprogramowanie jest tak dobre jak dane, które do niego trafią. Najpierw sprawdzamy i czyścimy Twoje, żeby przeszły poprawnie.",
      linkText: "Zobacz kontrolę jakości danych →",
    },
    ctaTitle: "Opisz problem, a nie rozwiązanie.",
    ctaBody:
      "Powiedz nam, co ludzie muszą zrobić i co im teraz w tym przeszkadza. Dostaniesz uczciwą ocenę, czy to budowa, poprawka, czy coś, czego w ogóle nie potrzebujesz.",
  },

  "automation-and-integrations": {
    metaTitle: "Automatyzacja i integracje",
    metaDescription:
      "Łączenie systemów, których już używasz: przenoszenie danych między nimi, wysyłanie powiadomień i usuwanie ręcznych kroków, których nikt już nie zauważa. Stała wycena w ciągu jednego dnia roboczego.",
    eyebrow: "Automatyzacja",
    title: "Automatyzacja i integracje",
    lede: "Większość firm nie potrzebuje nowego oprogramowania. Potrzebuje, żeby oprogramowanie, które już ma, rozmawiało ze sobą, a ktoś przestał co rano przepisywać te same dane między dwoma ekranami.",
    included: [
      {
        title: "Przenoszenie danych między systemami, których już używasz",
        body: "Dwa narzędzia, które oba trzymają listę Twoich klientów, utrzymywane w zgodzie. Zamówienie przyjęte w jednym miejscu pojawia się w drugim bez przepisywania.",
      },
      {
        title: "Uruchamianie rzeczy, które zależą od czyjejś pamięci",
        body: "Powiadomienie po przekroczeniu progu. Rekord tworzony, gdy przychodzi formularz. Drobne zdarzenia, które dziś trzymają się na uwadze jednej osoby.",
      },
      {
        title: "Usunięcie powtarzanego ręcznego kroku",
        body: "Codzienny eksport, cotygodniowe uzgadnianie, kopiuj-wklej, którego wszyscy przestali zauważać, bo zawsze tak się robiło.",
      },
      {
        title: "Zbudowane tak, żeby awaria była głośna",
        body: "Integracja, która przestaje działać po cichu, jest gorsza niż żadna, bo dalej jej ufasz. Te wysyłają alert, gdy się zepsują, zamiast po cichu nic nie robić.",
      },
    ],
    notIncluded: [
      "Automatyzacja aplikacji desktopowych i robotyzacja procesów - jeśli jedyna droga do systemu to klikanie w interfejs programu na Windowsie, to nie jest właściwa usługa",
      "Systemy bez API i bez używalnego eksportu. Gdzie dostawca naprawdę zamknął drzwi, mówimy to wcześnie, zamiast za to wystawiać rachunek",
      "Całkowita wymiana systemu, która jest budową, a nie integracją",
    ],
    faqs: [
      {
        q: "Co da się połączyć?",
        a: "Wszystko, co ma API albo używalny eksport, czyli większość nowoczesnych narzędzi. Pierwsze pytanie przy każdej integracji brzmi, czy drzwi w ogóle istnieją, i odpowiadamy na nie przed wyceną, a nie po niej.",
      },
      {
        q: "Skąd wiesz, że nadal działa?",
        a: "Bo sama Ci to mówi. Błędy wysyłają alert, zamiast mijać po cichu, i na tym polega cała różnica między integracją, na której możesz polegać, a taką, którą i tak w końcu sprawdzasz ręcznie.",
      },
      {
        q: "Jak wyceniana jest integracja?",
        a: "Według tego, co obejmuje. Dwa systemy z dobrym API i jasną regułą to małe zadanie; łańcuch pięciu z przypadkami brzegowymi już nie. Stałą kwotę dostajesz przed rozpoczęciem pracy, zwykle w ciągu jednego dnia roboczego.",
      },
    ],
    related: {
      title: "Łączysz systemy, które oba trzymają Twoich klientów?",
      body: "Integracja kopiuje wszystko, co dostanie, łącznie z duplikatami i nieaktualnymi adresami. Najpierw sprawdzamy i czyścimy dane, żeby to, co jest utrzymywane w zgodzie, było poprawne.",
      linkText: "Zobacz kontrolę jakości danych →",
    },
    ctaTitle: "Opisz to, co ktoś robi każdego ranka.",
    ctaBody:
      "Jeśli to te same kroki w tej samej kolejności, prawdopodobnie warto to zautomatyzować. Dostaniesz jasną odpowiedź, czy się da i ile by to kosztowało.",
  },

  "data-health-check": {
    metaTitle: "Kontrola jakości danych przed przeniesieniem lub importem",
    metaDescription:
      "Zanim przeniesiesz się do nowego sklepu, systemu księgowego czy CRM albo wgrasz listę: sprawdzamy każdy wiersz Twoich plików lub bazy, pokazujemy każdy problem z nazwą pliku, wierszem i komórką, a jeśli chcesz, sami go naprawiamy. Stała wycena w ciągu jednego dnia roboczego.",
    eyebrow: "Kontrola jakości danych",
    title: "Kontrola jakości danych",
    lede: "Przenosisz się do nowego systemu? Przed importem znajdziemy duplikaty, błędne adresy e-mail i niezgodne sumy, pokażemy Ci dokładnie, gdzie jest każdy z nich, i naprawimy je, jeśli chcesz.",
    uses: [
      "Przenosiny do nowego sklepu internetowego, na przykład Shopify",
      "Zmiana programu księgowego albo księgowej",
      "Przeniesienie klientów do nowego CRM albo systemu rezerwacji",
      "Wgranie listy do Mailchimpa albo innego narzędzia do mailingu",
      "Wczytanie cennika dostawcy do Twojego sklepu",
    ],
    included: [
      {
        title: "Każdy wiersz sprawdzony",
        body: "Duplikaty, brakujące wartości, błędne adresy e-mail, niemożliwe daty, ujemne ceny i sumy, które się nie zgadzają, w arkuszach, eksportach albo bazie danych.",
      },
      {
        title: "Raport, który da się przeczytać",
        body: "Prostym językiem, z plikiem, wierszem i komórką każdego problemu, od najpoważniejszych.",
      },
      {
        title: "Poprawki, jeśli ich chcesz",
        body: "Porządkujemy dane, pytamy Cię o wszystko, co niejasne, i sprawdzamy całość jeszcze raz.",
      },
    ],
    process: [
      {
        title: "Powiedz nam, co przenosisz",
        body: "Stałą wycenę dostajesz w ciągu jednego dnia roboczego.",
      },
      {
        title: "Udostępnij pliki",
        body: "Przez prywatny link, nigdy mailem.",
      },
      {
        title: "Odbierz raport",
        body: "Każdy problem i dokładnie to, gdzie jest.",
      },
      {
        title: "Odbierz czyste pliki",
        body: "Gotowe do importu, jeśli chcesz poprawek.",
      },
    ],
    selfServe: {
      title: "Chcesz najpierw zajrzeć samodzielnie, za darmo?",
      body: "Wypróbuj GoodToLoad, narzędzie, które zbudowaliśmy właśnie do tego. Działa w Twojej przeglądarce, więc Twoje pliki nigdy nie opuszczają komputera. Na razie jest dostępne po angielsku.",
      linkText: "Wypróbuj GoodToLoad →",
    },
    notIncluded: [
      "Dokumentacja medyczna i dane pacjentów",
      "Numery kart, numery Social Security i dane bankowe. Usuń najpierw te kolumny, a resztę nadal da się sprawdzić",
    ],
    faqs: [
      {
        q: "Co dzieje się z Twoimi danymi?",
        a: "Służą wyłącznie do Twojego zlecenia, nigdy nie są nikomu udostępniane ani nigdzie indziej wgrywane, i usuwamy je w ciągu 30 dni od zakończenia albo wcześniej, jeśli poprosisz.",
      },
    ],
    ctaTitle: "Niedługo się przenosisz? Sprawdź przed wgraniem.",
    ctaBody:
      "Powiedz nam, co przenosisz i dokąd. Stałą wycenę dostaniesz w ciągu jednego dnia roboczego.",
  },

  "playwright-testing": {
    metaTitle: "Testy automatyczne Playwright",
    metaDescription:
      "Automatyczne testy end-to-end logowania, płatności, rezerwacji i uprawnień. W kilku przeglądarkach, podłączone do Twojego CI i dostępne także dla aplikacji, których nie budowaliśmy. Stała wycena w ciągu jednego dnia roboczego.",
    eyebrow: "Testy automatyczne",
    title: "Testy automatyczne Playwright",
    lede: "Zestaw testów dla ścieżek, które kosztują Cię pieniądze, gdy się psują, uruchamiany przy każdym pushu. Dostępny także dla aplikacji, których nie budowaliśmy, a to większość tej pracy.",
    included: [
      {
        title: "Ścieżki, które mają znaczenie, a nie wskaźnik pokrycia",
        body: "Logowanie, płatność, rezerwacja, uprawnienia. Nazwane językiem, którego Twoja firma już używa, więc czerwony build mówi, co się zepsuło i kogo to dotyczy, a nie który plik rzucił wyjątek.",
      },
      {
        title: "Trzy silniki",
        body: "Chromium, Firefox i WebKit. Błędy, które pojawiają się tylko w Safari, są prawdziwe, i zwykle właśnie tak udaje się je znaleźć, zanim znajdzie je klient.",
      },
      {
        title: "Podłączone do Twojego pipeline'u",
        body: "Uruchamiane przy każdym pushu, w tym, czego już używasz - GitHub Actions, Jenkins albo czymś innym. Nie zestaw, o którego uruchomieniu ktoś musi pamiętać.",
      },
      {
        title: "Napisane tak, żeby przejął je Twój zespół",
        body: "Czytelne i łatwe do rozbudowy, przekazane z dokumentacją. Czyste przekazanie to normalne zakończenie, a nie utracona stała współpraca.",
      },
    ],
    notIncluded: [
      "Migracja istniejącego zestawu z innego frameworka i porządkowanie cudzych niestabilnych testów - jedno i drugie zwykle zamienia się w zobowiązanie bez końca, więc ich nie podejmujemy",
      "Testy obciążeniowe i wydajnościowe, które są inną dziedziną z innymi narzędziami",
      "Ręczne testowanie",
    ],
    faqs: [
      {
        q: "Czy możecie testować aplikację, której nie zbudowaliście?",
        a: "Tak, i to częstsza współpraca. Pisanie testów nie wymaga napisania aplikacji - często pomaga wręcz coś przeciwnego, bo świeże oko widzi założenia, których pierwotny zespół już nie dostrzega.",
      },
      {
        q: "Czy będziecie pracować w naszym repozytorium?",
        a: "Tak. Twoje repozytorium, Twoja strategia gałęzi, Twój proces przeglądu kodu. Testy przychodzą jako pull requesty, jak każda inna praca.",
      },
      {
        q: "Co obejmuje pierwszy zestaw testów?",
        a: "Kilka ścieżek, które najbardziej by zabolały, gdyby się zepsuły, podłączonych do CI i rzeczywiście uruchamianych. Cena zależy od tego, ile ścieżek ma znaczenie i ile pracy wymaga przygotowanie aplikacji do testów, a ustalamy ją przed rozpoczęciem pracy.",
      },
    ],
    ctaTitle: "Dowiedz się, co się psuje, zanim dowiedzą się klienci.",
    ctaBody:
      "Powiedz nam, które ścieżki kosztowałyby Cię najwięcej, gdyby jutro przestały działać. Zwykle to cała rozmowa o zakresie.",
  },
};
