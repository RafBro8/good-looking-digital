/**
 * The showcase and its case studies in Polish.
 *
 * work.ts stays the one source for everything that is not words: the order,
 * the addresses, which projects are for sale, which have a case study. This
 * file holds the words, and joins them on at build time. Project names and
 * product names stay as they are, as on the home page. The case study slugs
 * stay English too (see pl-slugs.ts), so a case study needs no Polish
 * address of its own, only its Polish words.
 *
 * The checks below fail the build when a project or case study is added in
 * English without its Polish twin, or with a section fewer.
 */

import { caseStudyPlSlugs } from "@/lib/pl-slugs";
import { projectPl } from "@/lib/pl";
import { sameShape } from "@/lib/pl-shape";
import {
  allProjects,
  beforeAfter,
  caseStudyProjects,
  readyMade,
  workGroups,
  workMeta,
  type CaseStudy,
  type WorkAudience,
  type WorkGroup,
  type WorkProject,
} from "@/lib/work";

export const workMetaPl: typeof workMeta = {
  metaTitle: "Realizacje",
  metaDescription:
    "Strony, aplikacje i projekty inżynierskie zbudowane przez Good Looking Digital, wszystkie działające i otwierane w nowej karcie.",
  eyebrow: "Realizacje",
  title: "Trzynaście działających projektów, które możesz otworzyć od razu.",
  lede: "Nie zrzuty ekranu i nie prezentacja. Każda z nich działa w publicznym internecie, a każdy link poniżej otwiera prawdziwą rzecz. Pięć z nich jest na sprzedaż w obecnej postaci.",
};

const groupCopy: Record<
  WorkAudience,
  Pick<WorkGroup, "eyebrow" | "title" | "lede">
> = {
  grow: {
    eyebrow: "Dla lokalnych firm",
    title: "Strony i oprogramowanie, dzięki którym dzwoni telefon",
    lede: "Zbudowane dla właściciela firmy, a nie dla jury konkursu. Pięć z nich to gotowe strony, które można kupić w całości, razem z nazwą firmy.",
  },
  platform: {
    eyebrow: "Dla zespołów technicznych",
    title: "Projekty inżynierskie",
    lede: "Narzędzia dla ludzi, którzy wydają oprogramowanie. We wszystkich są zestawy testów, migracje i ciągła integracja, bo po tej stronie płotu to jest właściwy produkt.",
  },
};

/** Stack chips that are words rather than product names. */
const builtPl: Record<string, string> = {
  "Static HTML": "Statyczny HTML",
  "No framework": "Bez frameworka",
  "No backend": "Bez backendu",
  "Live map": "Mapa na żywo",
  Realtime: "Czas rzeczywisty",
  "Browser only": "Tylko przeglądarka",
  Installable: "Do zainstalowania",
};

const goodBuildStudy: CaseStudy = {
  slug: "the-good-build-co",
  metaTitle:
    "The Good Build Co.: strona firmy budowlanej, która zostaje na krótkiej liście",
  metaDescription:
    "Jak zbudowana jest strona firmy budowlanej: najpierw proces, potem portfolio, najpierw zakres, potem liczby, i gotowa strona, którą wykonawca może kupić w całości.",
  eyebrow: "Historia projektu, do kupienia",
  title: "Właściciele domów nie wybierają wykonawcy. Skreślają kolejnych.",
  lede: "Zanim ktoś otworzy stronę wykonawcy, ma już otwarte trzy karty i szuka powodu, żeby zamknąć dwie z nich. Ta strona jest zbudowana wokół tego faktu, dlatego zaczyna od tego, jak przebiega praca, a nie od tego, jak dobrze wygląda jej efekt.",
  brief: [
    {
      title: "Strach nie dotyczy ceny, tylko chaosu",
      body: "Właściciele domów, którzy raz się sparzyli, nie martwią się samą kwotą. Martwią się, że kwota się zmieni, że ekipa nie przyjedzie we wtorek i że będą żyć w bałaganie sześć tygodni dłużej, niż ktokolwiek zapowiadał. Strona, która mówi tylko „zobacz, jaka ładna kuchnia”, nie dotknęła tego, czego naprawdę się boją.",
    },
    {
      title: "Większość stron wykonawców to galeria i numer telefonu",
      body: "Piękne zdjęcia, lista usług i ani słowa o tym, co dzieje się między pierwszym telefonem a ostatnią fakturą. W tę lukę wyobraźnia klienta wstawia najgorszą wersję i karta zostaje zamknięta.",
    },
    {
      title: "Krótka lista powstaje w mniej więcej minutę",
      body: "Telefon dostaje trzech wykonawców, nie siedmiu. Wszystko, co widać bez przewijania, walczy o jedno z tych trzech miejsc, a nic poniżej nie ma znaczenia, jeśli strona nie zasłuży na przewinięcie.",
    },
  ],
  decisions: [
    {
      title: "Proces to osobna strona, a nie akapit",
      body: "Oględziny, zakres i kosztorys, harmonogram budowy, staranne zakończenie. Cztery nazwane kroki, każdy z własną stroną, bo właściciel domu, który potrafi sobie wyobrazić kolejność, przestaje wyobrażać sobie chaos. To największa różnica między tą stroną a szablonem „galeria i numer”, z którym konkuruje.",
    },
    {
      title: "Najpierw zakres, potem liczby, w formularzu i w tekstach",
      body: "Formularz wyceny zaczyna od pytania, co w domu ma działać lepiej, a nie jaki jest budżet. Pytanie o budżet na początku zamienia pierwszy kontakt w negocjacje ceny, zanim ktokolwiek ustalił, na czym w ogóle polega praca. Pytanie o to, co jest nie tak, zamienia go w rozmowę, a rozmowa kończy się umówionymi oględzinami.",
    },
    {
      title: "Każdy projekt niesie fakt, a nie tylko zdjęcie",
      body: "Sześć tygodni realizacji. Czterysta osiemdziesiąt stóp kwadratowych. Trzy pomieszczenia zgrane ze sobą. Zdjęcie dowodzi gustu, a gust ma każdy konkurent. Liczba dowodzi, że praca była dobrze poprowadzona, a tego właściciel domu nie oceni na oko.",
    },
    {
      title: "Żadnego stockowego zdjęcia kasku na biurku",
      body: "Zdjęcia pokazują skończone wnętrza, bo właściciel domu kupuje efekt, a nie robociznę. Zdjęcia narzędzi i kamizelek odblaskowych sprzedają proces wykonawcy, który i tak ma jedno i drugie.",
    },
    {
      title: "Celowo bez backendu",
      body: "Cała strona jest statyczna. Wykonawca z czterema busami nie powinien wynajmować serwera, żeby trzymać na nim broszurę, i nic tu nie może paść o drugiej w nocy. Hosting kosztuje grosze, strony ładują się natychmiast, a jedyną ruchomą częścią jest formularz.",
    },
  ],
  limits: [
    "W wersji demonstracyjnej formularz wyceny jest symulacją i nigdzie nie trafia. Podłączenie go do prawdziwej skrzynki i sprawdzenie, że wiadomości dochodzą, jest częścią przekazania, a nie czymś, co kupujący odkryje sam.",
    "Bez portalu klienta, bez harmonogramu, bez płatności. Strona-broszura, która próbuje być narzędziem operacyjnym, robi jedno i drugie źle, a drugą połowę załatwia Kreworx.",
    "Liczby na stronie są przykładowe. Lata doświadczenia i liczbę zrealizowanych projektów zastępujemy prawdziwymi danymi kupującego albo usuwamy.",
    "Zdjęcia są stockowe, więc to cudza praca. Prawdziwy wykonawca dostarcza własne i to jedyna część, której nikt inny za niego nie zrobi.",
    "The Good Build Co. nie jest prawdziwą firmą, a strona ma informację o wersji demonstracyjnej i znacznik noindex. Jedno i drugie znika przy przekazaniu.",
  ],
  standing:
    "To jedna z pięciu gotowych stron, które można kupić w całości, taniej niż stronę budowaną od zera, z nazwą firmy i domeną .com w cenie. Nie zamawiasz projektu, tylko kupujesz taki, który już istnieje, a my zamieniamy go w Twoją firmę.",
  ctaTitle: "Chcesz, żeby ta strona była Twoja?",
  ctaBody:
    "Nazwa jest w cenie, domena przechodzi na Ciebie, a Twoje usługi, ceny i zdjęcia zastępują treści demonstracyjne, zanim cokolwiek trafi do sieci. Mniej więcej tydzień od decyzji do startu.",
};

const kreworxStudy: CaseStudy = {
  slug: "kreworx",
  metaTitle:
    "Kreworx: oprogramowanie do planowania pracy ekip w terenie dla firm usługowych",
  metaDescription:
    "Jak powstał Kreworx: cztery perspektywy tego samego poranka, przesuwanie zleceń przeciąganiem i link dla klienta, który zastępuje telefon z pytaniem „o której przyjadą”.",
  eyebrow: "Historia projektu",
  title: "Ten sam poranek, widziany z czterech krzeseł",
  lede: "Oprogramowanie do planowania pracy ekip w terenie to cztery produkty pod jedną nazwą. Właściciel, dyspozytor, technik i klient potrzebują tego samego wtorku, ale każdy musi go widzieć inaczej. Kreworx jest zbudowany wokół tego, a wersja demonstracyjna pozwala usiąść na każdym z czterech krzeseł.",
  brief: [
    {
      title: "System to grupowy czat",
      body: "Firma z czterema busami prowadzi dzień na tablicy, w papierowym kalendarzu i na grupowym czacie, a całość trzyma jedna osoba, która wszystko pamięta. To działa, dopóki ta osoba nie pojedzie na urlop, dwie osoby nie przesuną tego samego zlecenia albo klient nie zadzwoni w sprawie wizyty, której nikt nie zapisał.",
    },
    {
      title: "Cztery osoby, cztery różne poranki",
      body: "Właściciel chce wiedzieć, co zostało zrobione i ile kto jest winien. Dyspozytor chce widzieć tablicę i luki w niej. Technik chce swojego dnia i niczyjego więcej. Klient chce jednego: godziny. Oprogramowanie, które dobrze obsługuje jedną z tych osób, a resztę źle, zostaje porzucone przez trzy, które zawiodło.",
    },
    {
      title: "Telefon, który kosztuje najwięcej i jest wart najmniej",
      body: "„O której przyjadą?” to najczęstszy telefon, jaki odbiera firma usługowa. Przerywa pracę temu, kto odbierze, nie mówi klientowi niczego, czego nie dałoby się przekazać automatycznie, i powtarza się godzinę później.",
    },
  ],
  decisions: [
    {
      title: "Cztery krzesła i żadnej rejestracji, żeby na nich usiąść",
      body: "Wersja demonstracyjna zaczyna się od wyboru roli zamiast logowania. Wybierz właściciela, dyspozytora, głównego technika albo klienta i zmieniaj rolę w dowolnej chwili. Jedno konto demonstracyjne pokazałoby tylko jeden z czterech produktów, a ktoś, kto zobaczył widok dyspozytora, nigdy nie dowiedziałby się, dlaczego technik godzi się nosić go przy sobie cały dzień.",
    },
    {
      title: "Przeciągnij zlecenie, nie wypełniaj formularza",
      body: "Zmiany w harmonogramie robi się pod presją, zwykle z telefonem przy uchu. Okno z kalendarzem i przyciskiem Zapisz to trzy decyzje tam, gdzie powinien być jeden ruch. Zlecenie przesuwa się na tablicy, a widoki wszystkich innych przesuwają się razem z nim.",
    },
    {
      title: "Klient dostaje link, a nie konto",
      body: "Nikt nie instaluje aplikacji, żeby sprawdzić, kiedy przyjedzie serwisant pieca. Klient dostaje SMS z linkiem, link pokazuje dzień, a gdy zlecenie się przesunie, link już o tym wie. Bez hasła, bez pobierania i bez niczego do usunięcia potem.",
    },
    {
      title: "Tablica pokazuje stan, a nie tylko godzinę",
      body: "Zlecenie czekające na część nie odbędzie się dziś, niezależnie od tego, ile miejsca pokazuje kalendarz. „Zrobione”, „na miejscu” i „czeka na części” wyglądają inaczej na pierwszy rzut oka, bo dyspozytor szukający następnej luki rozpoznaje wzory, a nie czyta.",
    },
    {
      title: "Dane resetują się co noc",
      body: "To wersja demonstracyjna, więc jest zbudowana po to, żeby ją psuć. Przesuń wszystko, odwołaj wszystko, a rano wszystko wróci. Nic tu nie jest prawdziwe: Northline Mechanical, jej ekipy i klienci są wymyśleni.",
    },
  ],
  limits: [
    "Nie przyjmuje płatności. Widok właściciela pokazuje, ile kto jest winien, a ściąganie należności to zadanie dla innego narzędzia.",
    "Bez integracji z księgowością i płacami. Wykonawca ma już jedno i drugie, a sensowną wersją jest tu eksport, a nie drugie miejsce na te same liczby.",
    "Mapy korzystają z darmowego planu, co pasuje do wersji demonstracyjnej, a przy prawdziwej flocie byłoby płatnym planem.",
    "Jest zbudowany dla kilku busów, a nie stu. Flota, która potrzebuje korporacyjnych cen za stanowisko, to nie ta, dla której powstał.",
  ],
  standing:
    "Kreworx to nasz własny produkt, a nie praca dla klienta, dlatego nie ma przy nim logo klienta. Istnieje po to, żeby go pokazywać, a dla odpowiedniego wykonawcy - żeby go zainstalować i prowadzić jako własny.",
  ctaTitle: "Prowadzisz dzień na grupowym czacie?",
  ctaBody:
    "Otwórz wersję demonstracyjną, usiądź na krześle, które pasuje do Twojej pracy, i sprawdź, czy ta tablica jest lepsza od tej na ścianie. Jeśli tak, następny krok to dwudziestominutowa rozmowa o tym, czego potrzebowałaby Twoja wersja.",
};

const goodToLoadStudy: CaseStudy = {
  slug: "goodtoload",
  metaTitle: "GoodToLoad: sprawdzanie danych bez ich wysyłania",
  metaDescription:
    "Jak powstał GoodToLoad: narzędzie w Pythonie do sprawdzania danych, które działa w przeglądarce, więc pliki nie opuszczają komputera, samo dobiera kontrole do danych i pozwala zmieniać i zapisywać reguły.",
  eyebrow: "Historia projektu",
  title: "Narzędzie do sprawdzania danych, które nigdy ich nie widzi",
  lede: "Ktoś daje Ci arkusz i przysięga, że jest czysty. GoodToLoad go sprawdza i wskazuje wiersz i komórkę do poprawy: zdublowane identyfikatory, adresy e-mail, na które wiadomość nie dojdzie, niemożliwe daty, ujemne ceny, zamówienia, które się nie sumują. Działa w całości w Twojej przeglądarce, więc plik nie opuszcza komputera, na którym jest.",
  brief: [
    {
      title: "Złe dane podróżują po cichu",
      body: "Dwa produkty z tym samym kodem. Lista klientów, w której „Active” i „active” liczą się jako dwie różne rzeczy. Eksport z jednym przecinkiem bez cudzysłowu, który przesuwa każdą kolejną kolumnę. Każde z nich wygląda dobrze w arkuszu i psuje coś dalej: import, raport, e-mail, który wraca.",
    },
    {
      title: "Osoba z plikiem nie jest inżynierem danych",
      body: "Narzędzia, które to wyłapują, to programy wiersza poleceń i kroki w potokach danych. Osoba, która naprawdę ma arkusz, to właściciel sklepu albo kierownik biura, i potrzebuje odpowiedzi prostymi słowami, o własnym pliku, bez instalowania czegokolwiek.",
    },
    {
      title: "A plik zwykle jest prywatny",
      body: "Listy klientów i historie zamówień to dokładnie te pliki, których nikt nie powinien wysyłać na stronę obcej firmy, żeby je sprawdzić.",
    },
  ],
  decisions: [
    {
      title: "Python w przeglądarce i żadnego serwera",
      body: "Silnik sprawdzający to zwykły Python, a strona uruchamia ten sam kod w przeglądarce za pomocą Pyodide. Nie ma serwera, na który plik mógłby trafić, więc prywatność nie jest obietnicą w regulaminie, tylko wynika z tego, jak to zbudowano. Wiersz poleceń, bramka jakości w CI i strona wykonują identyczne kontrole, bo to jeden silnik.",
    },
    {
      title: "Sam dobiera kontrole, ale tylko na mocnych dowodach",
      body: "Plik przychodzi bez reguł, więc GoodToLoad go czyta i ustala, co jest w każdej kolumnie. Kontrola włącza się tylko wtedy, gdy dane wyraźnie tego wymagają: kolumna, w której prawie wszystko to daty, kolumna ID, w której prawie wszystko jest unikalne. Czysty plik musi wrócić jako czysty i pilnuje tego test.",
    },
    {
      title: "Czyta pliki, które ludzie naprawdę mają",
      body: "Eksporty z europejskich programów księgowych rozdzielane średnikami, Windows-1252 z Excela na Windowsie, skoroszyty z kilkunastoma arkuszami, eksporty sklepów w JSON i bazy SQLite. Każdy jest czytany taki, jaki jest, a wiersze, które nie pasują do nagłówka, są zgłaszane, a nie po cichu źle odczytywane.",
    },
    {
      title: "Zmień reguły i zobacz, co to zmieniło",
      body: "Każdą kontrolę można dostosować kolumna po kolumnie albo zapisać jako plik reguł dla kontroli obejmujących kilka plików. Po zmianie narzędzie mówi dokładnie, które problemy zniknęły, a które się pojawiły, a reguły można zapisać i uruchomić ponownie na eksporcie z następnego miesiąca.",
    },
    {
      title: "Testowane z prawdziwym silnikiem, w prawdziwej przeglądarce",
      body: "Testy end-to-end wrzucają prawdziwe pliki do zbudowanej strony i sprawdzają wyniki przy każdej zmianie. Istnieją, bo pewien błąd kiedyś zepsuł każde wczytanie pliku, a wszystkie testy jednostkowe przechodziły: testy uruchamiały zastępczą wersję silnika, a błąd tkwił w tym, jak przeglądarka rozmawiała z prawdziwą.",
    },
  ],
  limits: [
    "Sprawdza, ale nie poprawia. Mówi, która komórka jest błędna i dlaczego, a poprawki robisz w swoim arkuszu - albo robimy je my, w ramach kontroli jakości danych.",
    "Stare pliki .xls trzeba najpierw zapisać jako .xlsx. Bazy danych na żywo sprawdza się tylko z wiersza poleceń, bo przeglądarka nie może otworzyć połączenia z bazą.",
    "Przeglądarka jest wolniejsza od serwera: eksport ze 100 000 wierszy zajmuje około ośmiu sekund, a pojedyncze sprawdzenie jest ograniczone do 20 MB.",
    "Nie zgadnie Twoich reguł biznesowych. „Każde opłacone zamówienie ma zarejestrowaną płatność” trzeba zapisać jako regułę, zanim da się to sprawdzić.",
  ],
  standing:
    "GoodToLoad to nasze własne narzędzie, a nie praca dla klienta, dlatego nie ma przy nim logo klienta. Na stronie można z niego korzystać za darmo, na prawdziwych plikach. Na razie działa po angielsku.",
  ctaTitle: "Masz arkusz, któremu nie do końca ufasz?",
  ctaBody:
    "Wrzuć go do GoodToLoad i zobacz, co znajdzie. Działa w przeglądarce, więc plik zostaje na Twoim komputerze, a raport możesz pobrać, gdy skończy.",
};

/** The long description of each project, and its case study where it has one. */
const projectDetailPl: Record<
  string,
  { blurb: string; caseStudy?: CaseStudy }
> = {
  "good-build": {
    blurb:
      "Strona firmy budowlanej, od pierwszego przewinięcia do prośby o wycenę. Całe zadanie polega na przekonaniu właściciela domu, że ci ludzie przyjadą w dniu, w którym obiecali, więc strona poświęca miejsce skończonym realizacjom i prostym odpowiedziom zamiast przymiotnikom.",
    caseStudy: goodBuildStudy,
  },
  "front-street": {
    blurb:
      "Pełna strona salonu i day spa, z rezerwacją, którą można przejść od początku do końca, i kartami podarunkowymi do kupienia. Salony, które ukrywają ceny, tracą rezerwacje na rzecz salonu za rogiem, który tego nie robi, więc ten stawia cenę obok zabiegu i nie robi z tego problemu.",
  },
  "fade-to-gold": {
    blurb:
      "Kinowa strona dla filmowca i fotografa ślubnego. Otwiera się jak film: czarne pasy kadru rozsuwają się nad niemym ujęciem, każdy film ślubny gra na pełnym ekranie, a przy formularzu rezerwacji strona przechodzi z czerni w złoto. W panelu studia, który można wypróbować ze stopki, dodaje się zdjęcia prosto z telefonu albo aparatu, które same się zmniejszają, ustawia ich kolejność przeciąganiem i dodaje filmy z YouTube, bez dzwonienia do informatyka. Każda strona jest po angielsku i po polsku, szybko działa na telefonie i jest testowana w czterech przeglądarkach przy każdej zmianie.",
  },
  "blush-hour": {
    blurb:
      "Studio makijażu i fryzur zbudowane wokół poranka ślubu. Planer pyta, na którą wszyscy mają być gotowi i kto potrzebuje makijażu albo fryzury, a potem rozpisuje cały poranek fotel po fotelu, z wyceną i linkiem do wysłania druhnom. Kolor szminki można przymierzyć na własnej twarzy w przeglądarce, a zdjęcie nie opuszcza urządzenia. Zapisane makijaże i wybrane kolory trafiają razem z rezerwacją, a każda strona jest po angielsku i po polsku.",
  },
  "front-yard-famous": {
    blurb:
      "Dekoracje na urodziny i uroczystości, rezerwowane według daty, bo towar jest fizyczny, a data to cały produkt. Sezonowa, bardzo lokalna firma dokładnie tego rodzaju, którego uniwersalny szablon nie obsłuży bez walki.",
  },
  kreworx: {
    blurb:
      "Przeciągnij zlecenie po tablicy, żeby przesunąć termin, obserwuj ekipy na mapie na żywo i wyślij klientowi link, który odpowiada na pytanie „o której przyjadą”, żeby nikt nie musiał podnosić słuchawki. Dla firm usługowych, które dziś prowadzą dzień na grupowym czacie.",
    caseStudy: kreworxStudy,
  },
  provisio: {
    blurb:
      "Konsultanci, coachowie i korepetytorzy. Dostępność, rezerwacje, przypomnienia i widok dla klienta, z testami jednostkowymi i end-to-end podpiętymi pod CI, żeby zmiana w kalendarzu nie mogła po cichu zepsuć rezerwacji, którą miała chronić.",
  },
  certaops: {
    blurb:
      "Zapytania, wyceny, zaplanowane zlecenia i przypomnienia na jednej tablicy. Skierowane wprost do firmy usługowej, która dziś działa na notesie, tablicy i bardzo dobrej pamięci jednej osoby, co działa, dopóki ta osoba nie pojedzie na urlop.",
  },
  sealmark: {
    blurb:
      "Podpisz PDF, zdjęcie papierowego formularza albo zwykły plik tekstowy i zabezpiecz go tak, że zmiana choćby jednego bajtu będzie widoczna. Całość działa w przeglądarce: plik nie opuszcza urządzenia, a tego większość usług do podpisywania obiecać nie może.",
  },
  goodtoload: {
    blurb:
      "Wrzuć arkusz albo plik z danymi, a narzędzie samo dobierze kontrole pasujące do danych i pokaże dokładnie, który wiersz i którą komórkę poprawić. Silnik w Pythonie działa w przeglądarce, więc plik nie opuszcza komputera, a ten sam silnik sprawdza bazy danych na żywo z wiersza poleceń i w CI.",
    caseStudy: goodToLoadStudy,
  },
  claritas: {
    blurb:
      "Okno na automatyczne uruchomienia testów bez wiersza poleceń, bez IDE i bez plików YAML do edycji. Zbudowane na obserwacji, że ludzie, którzy najbardziej potrzebują wiedzieć, czy testy przeszły, to zwykle ci, którzy mają najmniej narzędzi, żeby to sprawdzić.",
  },
  "release-sentinel": {
    blurb:
      "Śledzi wydania, uruchomienia testów i błędy, a potem zwraca READY, AT RISK albo BLOCKED razem z każdym powodem, dla którego doszedł do takiego werdyktu. Chodzi właśnie o powody: bramka, która tylko mówi nie, niczego nikogo nie uczy. Spring Boot i PostgreSQL, ze schematem pod kontrolą wersji.",
  },
};

for (const project of allProjects) {
  const where = `pl-work: ${project.id}`;
  const detail = projectDetailPl[project.id];
  if (!detail) throw new Error(`${where} has no Polish blurb`);
  if (Boolean(project.caseStudy) !== Boolean(detail.caseStudy))
    throw new Error(`${where}: case study in one language only`);
  if (project.caseStudy) {
    sameShape(project.caseStudy, detail.caseStudy, `${where}.caseStudy`);
    if (detail.caseStudy!.slug !== project.caseStudy.slug)
      throw new Error(`${where}: the case study keeps its English slug`);
  }
}
if (
  caseStudyProjects.map((p) => p.caseStudy.slug).join() !==
  caseStudyPlSlugs.join()
)
  throw new Error("pl-slugs.ts: caseStudyPlSlugs does not match work.ts");

/** A project with every word in Polish: card lines, blurb, chips, case study. */
export function workProjectPl(project: WorkProject): WorkProject {
  const detail = projectDetailPl[project.id];
  return {
    ...projectPl(project),
    blurb: detail.blurb,
    built: project.built.map((item) => builtPl[item] ?? item),
    ...(detail.caseStudy ? { caseStudy: detail.caseStudy } : {}),
  };
}

export const workGroupsPl: WorkGroup[] = workGroups.map((group) => ({
  ...group,
  ...groupCopy[group.id],
  projects: group.projects.map(workProjectPl),
}));

export const readyMadePl: typeof readyMade = {
  eyebrow: "Gotowe do kupienia",
  title: "Gotowa strona z Twoimi treściami, w sieci w tydzień",
  lede: "Pięć z powyższych stron jest zbudowanych, przetestowanych i czeka. Nie zamawiasz projektu, tylko kupujesz taki, który już istnieje, a my zamieniamy go w Twoją firmę.",
  priceHeading: "Taniej niż strona od zera",
  priceNote:
    "Jedna stała cena, niezależnie od tego, którą z czterech wybierzesz, i niższa niż za stronę budowaną od zera. Zapytaj, a dostaniesz ją w ciągu jednego dnia roboczego. Połowa na start, połowa po Twojej akceptacji.",
  includes: [
    {
      title: "Nazwa i domena .com",
      body: "Nazwa firmy jest częścią pakietu, a domena przechodzi na Ciebie. Nazwa, którą ludzie zapamiętują, jest warta więcej niż większość tego, co kosztuje strona.",
    },
    {
      title: "Twoje treści zamiast naszych",
      body: "Usługi, ceny, godziny otwarcia, pracownicy i dane kontaktowe. Teksty demonstracyjne znikają, a Twoje pojawiają się, zanim cokolwiek trafi do sieci.",
    },
    {
      title: "Formularze, które do Ciebie docierają",
      body: "Zapytania i rezerwacje trafiają do Twojej skrzynki, zamiast znikać. Sprawdzone przed przekazaniem, a nie po nim.",
    },
    {
      title: "Działa pod Twoją domeną",
      body: "Hosting skonfigurowany, certyfikat wystawiony, Profil Firmy w Google podłączony. Dostajesz klucze do wszystkiego.",
    },
  ],
  excludes: {
    title: "Czego nie obejmuje",
    body: "Zdjęć Twojej własnej firmy - te dostarczasz Ty. Każda z powyższych wersji demonstracyjnych używa zdjęć stockowych, a strona pokazująca cudzy lokal to obietnica, której nie dotrzymasz, gdy klient przejdzie przez drzwi.",
  },
  careNote:
    "Hosting i opieka są osobno, w planie miesięcznym, z którego możesz zrezygnować, kiedy chcesz. Strona i tak należy do Ciebie.",
  cta: "Zapytaj o cenę",
};

export const beforeAfterPl: typeof beforeAfter = {
  id: beforeAfter.id,
  kind: "Przed i po",
  name: beforeAfter.name,
  badge: "Fikcyjna firma, zbudowana przez nas dwa razy",
  hook: "Ta sama firma, dwie strony. Otwórz obie na telefonie, a liczby przestaną być abstrakcyjne.",
  blurb:
    "Zbudowaliśmy stronę, jaką wciąż ma większość lokalnych firm usługowych, potem przebudowaliśmy ją tak, jak budujemy dla klientów, i zmierzyliśmy obie w ten sam sposób. Firma, ceny i opinie na obu stronach są fikcyjne.",
  before: {
    label: "Przed",
    url: beforeAfter.before.url,
    host: beforeAfter.before.host,
    see: "Typowy szablon strony wykonawcy: przesuwany baner ze zdjęciami, wyskakujące okienko, dymek czatu i trzy numery telefonu do wyboru. Większość stron lokalnych firm usługowych wciąż tak wygląda.",
    facts: [
      { label: "Wynik szybkości", value: "66 na 100" },
      { label: "Zanim telefon pokaże stronę", value: "35,6 sekundy" },
      { label: "Do pobrania", value: "8,3 MB" },
      { label: "Kliknięcia do połączenia", value: "2, z menu 3 numerów" },
    ],
  },
  after: {
    label: "Po",
    url: beforeAfter.after.url,
    host: beforeAfter.after.host,
    see: "Zbudowana dla kogoś, komu właśnie wysiadło ogrzewanie: pomoc w diagnozie z widełkami cen, rezerwacja z wyborem przedziału godzinowego i śledzenie technika na żywo.",
    facts: [
      { label: "Wynik szybkości", value: "92 na 100" },
      { label: "Zanim telefon pokaże stronę", value: "2,7 sekundy" },
      { label: "Do pobrania", value: "468 KB" },
      { label: "Kliknięcia do połączenia", value: "1" },
    ],
  },
  measured:
    "Zmierzone w Google Lighthouse przy symulowanym wolnym połączeniu na telefonie, mediana z pięciu pomiarów, 25 listopada 2026.",
  compareUrl: beforeAfter.compareUrl,
  compareCta: "Porównaj je obok siebie",
  hint: "Brightwell nie jest na sprzedaż, bo nie istnieje. Jeśli Twoja strona bardziej przypomina tę po lewej, to ta po prawej jest pracą, którą wykonujemy.",
  hintCta: "Zapytaj o przebudowę",
};

sameShape(workMeta, workMetaPl, "workMetaPl");
sameShape(readyMade, readyMadePl, "readyMadePl");
sameShape(beforeAfter, beforeAfterPl, "beforeAfterPl");

/** The showcase page's own words. */
export const workWords = {
  en: {
    projects: "Projects",
    forSale: "For sale today",
    screenshots: "Screenshots",
    availableToBuy: "Available to buy",
    readStudy: "Read the case study",
    opens: (host: string) => `Opens ${host} in a new tab.`,
    openSite: (label: string, host: string) =>
      `Open the ${label.toLowerCase()} site, ${host}, in a new tab`,
    open: "Open",
    newTab: "(opens in a new tab)",
    closeTitle: "Every one of those opened in a new tab, which is the point.",
    closeBody:
      "A portfolio of screenshots asks you to take somebody’s word for it. These are live, so you can click the buttons, break something, and see what happens. If one of them is close to what you need, the next step is a twenty-minute call.",
    bookCall: "Book a call",
  },
  pl: {
    projects: "Projekty",
    forSale: "Na sprzedaż",
    screenshots: "Zrzuty ekranu",
    availableToBuy: "Do kupienia",
    readStudy: "Zobacz, jak powstał projekt",
    opens: (host: string) => `Otwiera ${host} w nowej karcie.`,
    openSite: (label: string, host: string) =>
      `Otwórz stronę „${label}”, ${host}, w nowej karcie`,
    open: "Otwórz",
    newTab: "(otwiera się w nowej karcie)",
    closeTitle:
      "Każda z nich otworzyła się w nowej karcie i właśnie o to chodzi.",
    closeBody:
      "Portfolio ze zrzutami ekranu prosi, żeby uwierzyć komuś na słowo. Te działają, więc możesz klikać przyciski, coś zepsuć i zobaczyć, co się stanie. Jeśli któraś jest bliska temu, czego potrzebujesz, następnym krokiem jest dwudziestominutowa rozmowa.",
    bookCall: "Umów rozmowę",
  },
};

/** A case study page's own headings. */
export const caseStudyWords = {
  en: {
    openAria: (name: string, host: string) =>
      `Open ${name} at ${host} in a new tab.`,
    open: "Open",
    all: "All thirteen projects",
    brief: "What it is for",
    decisions: "Decisions, and why",
    decisionsBody:
      "The parts worth arguing about. Anything here could have gone the other way, and the reason it did not is the actual work.",
    limits: "What it deliberately does not do",
    standing: "Where this one stands",
    bookCall: "Book a call →",
  },
  pl: {
    openAria: (name: string, host: string) =>
      `Otwórz ${name} pod adresem ${host} w nowej karcie.`,
    open: "Otwórz",
    all: "Wszystkie trzynaście projektów",
    brief: "Do czego służy",
    decisions: "Decyzje i ich powody",
    decisionsBody:
      "Kwestie, o które warto się spierać. Każda z tych decyzji mogła zapaść inaczej, a powód, dla którego tak się nie stało, to właściwa praca.",
    limits: "Czego celowo nie robi",
    standing: "Czym ten projekt jest dziś",
    bookCall: "Umów rozmowę →",
  },
};
