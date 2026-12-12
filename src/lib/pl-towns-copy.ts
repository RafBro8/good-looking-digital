import type { TownCopy } from "@/lib/pl-towns";

/**
 * The seven town pages in Polish, keyed by English slug. Every section is
 * true of its own town only, exactly as in towns.ts; these are translations,
 * not new claims. Town names keep their English spelling and are declined the
 * way Chicago's Polish speakers say them (w Mokenie, w Orland Parku).
 */
export const townsPlCopy: Record<string, TownCopy> = {
  "web-design-mokena": {
    metaTitle: "Projektowanie stron internetowych w Mokenie, IL",
    metaDescription:
      "Strony internetowe dla firm z Mokeny, od projektanta, który naprawdę tu mieszka. Nie od krajowej agencji z podstroną o Mokenie.",
    lede: "Good Looking Digital ma siedzibę w Mokenie. Nie jest to krajowa agencja z doklejoną podstroną o Mokenie, tylko jeden programista, który tu mieszka, tu pracuje i może spotkać się z Tobą w Twojej firmie.",
    local: [
      {
        title: "Naprawdę tu jesteśmy",
        body: "Gdy szukasz projektanta stron w Mokenie, znajdziesz głównie szablonowe strony agencji oddalonych o trzy stany, z nazwą miejscowości wstawioną w zdanie. To firma zarejestrowana w Illinois i prowadzona z Mokeny, a osoba, która odbiera telefon, to ta sama osoba, która pisze kod.",
      },
      {
        title: "To miasteczko fachowców",
        body: "Związek Pipefitters Local 597 prowadzi stąd jeden z najlepszych programów praktyk budowlanych w kraju, a ABC Supply i Gordon Electric też mają siedziby w Mokenie. Jeśli jesteś wykonawcą w Mokenie, jesteś w dobrym towarzystwie - a strona dla wykonawcy to zupełnie inne zadanie niż strona dla butiku.",
      },
      {
        title: "Front Street i bycie na niej widocznym",
        body: "Centrum leży przy linii Metra Rock Island, a miejscowość prowadzi strefę TIF z dotacjami na odnowienie fasad i szyldów. Jeśli otwierasz się przy Front Street, szyld i strona to ten sam problem w dwóch materiałach: dać się znaleźć i wyglądać poważnie.",
      },
      {
        title: "Na tyle blisko, żeby podać Ci rękę",
        body: "Piętnaście minut do New Lenox, Frankfortu, Tinley Parku czy Orland Parku. Na tyle blisko, żeby usiąść z Tobą, dobrze przyjrzeć się miejscu i przejść przez teksty na żywo, zamiast robić wszystko mailowo i liczyć na to, że dobrze się zrozumieliśmy.",
      },
    ],
    faqs: [
      {
        q: "Czy możemy się spotkać na żywo?",
        a: "Tak. Good Looking Digital działa z Mokeny, więc spotkanie w Twojej firmie, na placu albo przy kawie na Front Street to zwykły sposób na rozpoczęcie, a nie wyjątkowa przysługa.",
      },
      {
        q: "Czy pracujecie tylko z firmami z Mokeny?",
        a: "Nie. Większość pracy to południowo-zachodnie przedmieścia, od Frankfortu po Orland Park, a część dla firm z dowolnego miejsca z przeglądarką. Mokena to po prostu miejsce, gdzie stoi biurko.",
      },
      {
        q: "Jesteśmy wykonawcą, a nie sklepem. Czy to inny rodzaj strony?",
        a: "Zwykle tak. Strona wykonawcy musi udowodnić, że przyjeżdżasz i kończysz robotę, więc opiera się na wykonanych zleceniach, obszarze, który obsługujesz, i łatwej prośbie o wycenę. Strona sklepu opiera się na godzinach, lokalizacji i tym, co jest na półkach.",
      },
    ],
    ctaTitle: "Dwadzieścia minut i jasna odpowiedź.",
    ctaBody:
      "Powiedz nam, czym się zajmujesz i kto ma do Ciebie dzwonić. Jeśli to nie jest dobre dopasowanie, usłyszysz to w tej rozmowie, a nie po fakturze.",
  },

  "web-design-new-lenox": {
    metaTitle: "Projektowanie stron internetowych w New Lenox, IL",
    metaDescription:
      "Strony internetowe, branding i pozyskiwanie zapytań dla fachowców i małych firm z New Lenox, od projektanta z Mokeny, piętnaście minut stąd, który sam pisze kod.",
    lede: "New Lenox jest piętnaście minut od naszego biurka w Mokenie. Na tyle blisko, żeby spotkać się na miejscu zlecenia, zamiast ustalać wszystko mailowo i liczyć na to, że dobrze się zrozumieliśmy.",
    local: [
      {
        title: "Szpital i wszyscy, którzy pracują wokół niego",
        body: "Silver Cross zatrudnia tu około trzech i pół tysiąca osób, co jest niezwykłą liczbą jak na miejscowość tej wielkości. Przyciąga wszystkich, którzy ich obsługują - fachowców, gastronomię, usługi - i dlatego w New Lenox jest więcej małych firm walczących o lokalnych klientów, niż zwykle bywa w takim miejscu.",
      },
      {
        title: "Zbudowana pod to, jak naprawdę wynajmuje się wykonawcę",
        body: "Ktoś chce taras, łazienkę, podłogę. Pyta sąsiada, a potem sprawdza Cię w internecie, żeby zobaczyć, czy Twoja firma naprawdę istnieje. Rozstrzygają zdjęcia Twoich prawdziwych realizacji i numer, pod którym ktoś odbiera, a to inne zadanie niż strona sprzedająca produkty.",
      },
      {
        title: "Strona, której nie wstyd wysłać",
        body: "Wielu dobrych fachowców w okolicy wciąż ma coś zbudowanego lata temu, co źle wygląda na telefonie. Nie traci przez to klientów, którzy już ich znają. Traci tych, którzy wybierają między nimi a drugą firmą, którą im polecono.",
      },
      {
        title: "Piętnaście minut drogą Route 30",
        body: "Zdjęcia robisz Ty - telefon przy porządnym świetle dziennym naprawdę wystarczy - a my podpowiemy, które warto zrobić i które pominąć, bo w tym większość ludzi się myli. Twoje prawdziwe realizacje zawsze wygrywają ze stockowymi zdjęciami cudzej kuchni i to jedyna rzecz na stronie, której nikt nie może od Ciebie skopiować.",
      },
    ],
    faqs: [
      {
        q: "Większość naszych zleceń pochodzi z poleceń. Czy nadal potrzebujemy strony?",
        a: "Właśnie dlatego. Ktoś, komu podano Twoje nazwisko, sprawdza Cię, zanim zadzwoni, a to, co znajdzie, albo potwierdza polecenie, albo po cichu je przekreśla.",
      },
      {
        q: "Czy da się to zrobić poza naszymi najbardziej pracowitymi miesiącami?",
        a: "Tak. Od Ciebie potrzebujemy głównie zdjęć i jednej krótkiej rozmowy, a reszta dzieje się bez odrywania Cię od zlecenia.",
      },
      {
        q: "Jak daleko jesteście?",
        a: "Około piętnastu minut drogą Route 30 z Mokeny, więc łatwo przyjechać i zobaczyć Twoje prace na miejscu.",
      },
    ],
    ctaTitle: "Pokaż nam swoje prace. Resztą zajmiemy się my.",
    ctaBody:
      "Zdjęcia kilku realizacji i dwadzieścia minut przy telefonie to naprawdę większość tego, czego potrzeba na start.",
  },

  "web-design-frankfort": {
    metaTitle: "Projektowanie stron internetowych we Frankforcie, IL",
    metaDescription:
      "Strony internetowe i branding dla butików, restauracji i usług profesjonalnych we Frankforcie, od projektanta dziesięć minut stąd. Zbudowane tak, żeby wyglądały jak lokal, który już prowadzisz.",
    lede: "Frankfort ma centrum, po którym ludzie chcą spacerować, a to rzadsze, niż się wydaje. Jeśli ktoś już uznał, że przy Twojej witrynie warto się zatrzymać, strona nie powinna być tym, co to zniweczy.",
    local: [
      {
        title: "Centrum, które zasługuje na odwiedzających",
        body: "Na Breidert Green odbywają się targ rolniczy, koncerty plenerowe, jarmarki rękodzieła i zlot samochodów, a w historycznej dzielnicy są butiki, restauracje i ponad trzydzieści firm z usługami profesjonalnymi. To firmy, których klienci już widzieli je na żywo, a to zmienia to, co musi zrobić strona.",
      },
      {
        title: "Musi pasować do wnętrza",
        body: "Ktoś, komu Twój lokal spodobał się na tyle, żeby Cię wyszukać, zauważy, jeśli strona w niczym nie przypomina miejsca, w którym stał. Przenoszą to pismo, kolory i zdjęcia, a to są decyzje, a nie ustawienia - czyli część, której szablon za Ciebie nie zrobi.",
      },
      {
        title: "Znajdowana przez ludzi, którzy już tu przyjeżdżają",
        body: "Frankfort przyciąga gości na targ, szlak i festiwale. Sprawdzają, gdzie zjeść i co jest otwarte, stojąc na Kansas Street. Bycie widocznym w tej chwili jest warte więcej niż wysoka pozycja na cokolwiek ogólniejszego.",
      },
      {
        title: "Dziesięć minut stąd",
        body: "Na tyle blisko, żeby zobaczyć lokal, zanim cokolwiek dla niego zaprojektujemy. Sklep, studio czy gabinet ma już swój styl, a sensowna wersja tej pracy zaczyna się od zwrócenia na niego uwagi, a nie od proponowania czegoś od zera.",
      },
    ],
    faqs: [
      {
        q: "Czy strona może oddać klimat naszego lokalu?",
        a: "Od tego się zaczyna. Przyjeżdżamy obejrzeć lokal, szyldy i to, co sprzedajesz, żeby strona była jak wejście przez Twoje drzwi, a nie szablon z Twoim logo.",
      },
      {
        q: "Czy budujecie strony dla restauracji?",
        a: "Tak. Na telefonie strona restauracji stoi albo upada na trzech rzeczach: menu, godzinach i szybkim sposobie na rezerwację albo telefon. Te idą na pierwszy plan, a wszystko inne czeka za nimi.",
      },
      {
        q: "Jak blisko jesteście?",
        a: "Dziesięć minut stąd, w Mokenie, więc wizyta w Twoim lokalu to kwestia popołudnia, a nie wyprawy.",
      },
    ],
    ctaTitle: "Pozwól nam przyjechać i to zobaczyć.",
    ctaBody:
      "Opowiedz nam o swojej firmie i o tym, czego chcesz więcej. Dostaniesz plan i cenę na piśmie, a nie tablicę inspiracji.",
  },

  "web-design-orland-park": {
    metaTitle: "Projektowanie stron internetowych w Orland Parku, IL",
    metaDescription:
      "Strony internetowe dla firm z Orland Parku, od lokalnego projektanta, który buduje i testuje każdą stronę. Piętnaście minut stąd, w Mokenie.",
    lede: "Orland Park ma najbardziej ruchliwy pas handlowy w okolicy i zaraz będzie jeszcze bardziej ruchliwy. Amazon buduje na rogu 159th i LaGrange swój pierwszy w kraju stacjonarny megasklep, a cokolwiek sprzedajesz, ruch przy tym skrzyżowaniu zaraz się zmieni.",
    local: [
      {
        title: "Pas handlowy, na którym zaraz zrobi się ciaśniej",
        body: "Rada miejscowości zatwierdziła 229 000 stóp kwadratowych na trzydziestu pięciu akrach w miejscu dawnego Petey's. Pieniądze z podatku od sprzedaży są już przeznaczone na poszerzenie skrzyżowania. Więcej aut, więcej uwagi i bardzo duży konkurent, który uczy wszystkich w okolicy sprawdzać telefon, zanim zdecydują, gdzie się zatrzymać.",
      },
      {
        title: "Nie jesteśmy agencją marketingową",
        body: "Są tu agencje i niektóre z nich są naprawdę dobre, co warto powiedzieć wprost, zamiast udawać, że jest inaczej. To coś innego: jeden doświadczony programista, który buduje stronę i pisze testy automatyczne dla części przynoszących Ci zlecenia, a nie zespół, który zleca budowę komuś, kogo nigdy nie poznasz.",
      },
      {
        title: "Na tyle duże, że drugie miejsce dużo kosztuje",
        body: "W miejscowości z sześćdziesięcioma tysiącami mieszkańców i regionalnym zasięgiem handlowym nikt nie musi zadowalać się tym, kto pojawi się pierwszy. Ludzie porównują. A to znaczy, że różnicę między stroną, która odpowiada na ich pytanie w pięć sekund, a taką, na której trzeba szukać numeru telefonu, mierzy się w zleceniach, a nie w komplementach.",
      },
      {
        title: "Drogą LaGrange, a nie przez pół kraju",
        body: "Większość firm sprzedających Ci stronę w Orland Parku nigdy tu nie przyjedzie. My możemy przyjechać i zobaczyć miejsce, co zmienia to, co powstaje, i wrócić przed końcem popołudnia.",
      },
    ],
    faqs: [
      {
        q: "Czy spotkacie się z nami w Orland Parku?",
        a: "Tak. Mokena jest piętnaście minut drogą LaGrange, więc spotkanie w Twojej firmie to zwykły sposób na rozpoczęcie.",
      },
      {
        q: "Czy pracujecie z handlem i restauracjami, czy tylko z fachowcami?",
        a: "Z jednymi i drugimi. Handel i gastronomia potrzebują, żeby godziny, lokalizacja i oferta były oczywiste w ciągu kilku sekund na telefonie. Fachowcy potrzebują dowodu wykonanych prac i szybkiego sposobu na prośbę o wycenę. Każda strona jest budowana pod to, czym jest.",
      },
      {
        q: "Czy możecie pomóc nam pojawiać się, gdy ludzie szukają w Orland Parku?",
        a: "W granicach, które jasno określimy. Szybka, porządnie zbudowana strona i pełny profil firmy w Google sprawiają, że możesz się pojawić. Jak wysoko, decydują opinie i czas, a nikt uczciwy nie obiecuje pierwszego miejsca.",
      },
    ],
    ctaTitle: "Zanim zmieni się to skrzyżowanie.",
    ctaBody:
      "Powiedz nam, co sprzedajesz i kogo chcesz u siebie widzieć. Dostaniesz plan i cenę na piśmie oraz uczciwą odpowiedź, jeśli nas nie potrzebujesz.",
  },

  "web-design-tinley-park": {
    metaTitle: "Projektowanie stron internetowych w Tinley Parku, IL",
    metaDescription:
      "Strony internetowe, branding i pozyskiwanie zapytań dla firm z Tinley Parku, od projektanta dwadzieścia minut stąd, który pisze kod i go testuje.",
    lede: "Tinley Park spędził ostatnie lata na przebudowie centrum, a Harmony Square ją zwieńczył. Scena koncertowa, lodowisko i nowe sklepy na rogu Oak Park Avenue i North Street oznaczają, że obok Twoich drzwi przechodzi więcej ludzi niż w zeszłym roku.",
    local: [
      {
        title: "Większy ruch pieszy niż rok temu",
        body: "Harmony Square przyciąga ludzi na Oak Park Avenue z innego powodu niż sprawy do załatwienia, a to najtrudniejszy do zdobycia rodzaj gościa i najłatwiejszy do zmarnowania. Przychodzą, sprawdzają, co jest otwarte, i decydują w jakieś osiem sekund.",
      },
      {
        title: "Tysiąc czterysta firm to zatłoczona sala",
        body: "Mniej więcej tyle działa tu firm, a najstarsza handluje od 1928 roku. Wiele z nich jest znakomitych i prawie niewidocznych w internecie, bo strona powstała raz i nikt jej potem nie ruszał. To luka, a jej zamknięcie jest tańsze, niż spodziewa się większość właścicieli.",
      },
      {
        title: "Ludzie z pociągu już trzymają telefon w ręku",
        body: "Stacja Oak Park Avenue wypuszcza gości na ulicę bez pojęcia, dokąd iść, a decydują na podstawie tego, co pokaże im telefon. To inny klient niż ktoś, kto przyjechał tu celowo autem, i bardziej niż pomysłowość nagradza to, że łatwo Cię znaleźć.",
      },
      {
        title: "Dwadzieścia minut i ta sama osoba przez cały czas",
        body: "Na tyle blisko, żeby przyjechać i się rozejrzeć, zanim cokolwiek zaprojektujemy. A osoba, która odbierze telefon za rok, to ta sama, która stronę zbudowała, co zwykle tak nie wygląda.",
      },
    ],
    faqs: [
      {
        q: "Jesteśmy blisko Oak Park Avenue. Co jest najważniejsze dla przechodniów?",
        a: "Poprawność na telefonie. Właściwe godziny otwarcia, pinezka na mapie, która trafia w Twoje drzwi, i strona, która załaduje się, zanim dojdą do rogu, znaczą dla kogoś, kto już jest na ulicy, dużo więcej niż cokolwiek pomysłowego.",
      },
      {
        q: "Czy możecie poprawić stronę, którą już mamy?",
        a: "Czasem tak. Jeśli adres i treści są w porządku, przebudowa może je zachować i wymienić to, co wolne albo niewygodne. Jeśli strony nie da się uratować, powiemy to i wyjaśnimy dlaczego.",
      },
      {
        q: "Jak daleko jesteście?",
        a: "Dwadzieścia minut z Mokeny, na tyle blisko, żeby zobaczyć Twój lokal, zanim cokolwiek zaprojektujemy.",
      },
    ],
    ctaTitle: "Złap ich, póki tam stoją.",
    ctaBody:
      "Powiedz nam, czym się zajmujesz i kogo chcesz widzieć w drzwiach. Dwadzieścia minut przy telefonie to większość tego, czego potrzeba na start.",
  },

  "web-design-lemont": {
    metaTitle: "Projektowanie stron internetowych w Lemont, IL",
    metaDescription:
      "Strony internetowe dla firm z Lemont, od historycznego centrum po fachowców. Projektant i programista z okolicy, a nie szablon.",
    lede: "Lemont ma czternaście kwartałów centrum wpisanych do National Register i krajowe laboratorium na skraju miejscowości. Bardzo niewiele miejscowości tej wielkości ma jedno i drugie, a razem decydują o tym, kim są Twoi klienci.",
    local: [
      {
        title: "Trzydzieści osiem budynków, których nie wolno zepsuć",
        body: "Historyczna dzielnica w centrum jest w National Register od 2016 roku, razem z wapiennymi fasadami, co jest prawdziwym atutem i prawdziwym ograniczeniem. Nie przebudujesz witryny, żeby się wyróżnić. Możesz za to zmienić to, co ktoś znajdzie, gdy najpierw wyszuka to miejsce w internecie.",
      },
      {
        title: "Wśród Twoich sąsiadów jest tysiąc czterystu naukowców",
        body: "Argonne ma adres w Lemont, trzy i pół tysiąca pracowników oraz tysiąc czterystu naukowców i inżynierów, z których trzy czwarte ma doktorat. To wyjątkowo wymagający rynek lokalny. Strona, która wygląda na skleconą w jedno popołudnie, inaczej odbierają ludzie, którzy całe życie zawodowe zajmują się szczegółami.",
      },
      {
        title: "Goście, którzy przyjechali dla kanału",
        body: "Korytarz kanału Illinois i Michigan przyciąga ludzi szlakiem, historią i restauracjami, a przyjeżdżają bez planu poza obiadem. To, czy Cię znajdą, rozstrzyga wyłącznie telefon, w ciągu dziesięciu minut między zaparkowaniem a decyzją.",
      },
      {
        title: "Stary budynek, współczesne oczekiwania",
        body: "Firma działająca w wapiennym lokalu z lat 70. XIX wieku nadal jest oceniana na pięciocalowym ekranie. Urok sam się nie przeniesie, a zdjęcia i słowa to jedyna jego część, która podróżuje.",
      },
    ],
    faqs: [
      {
        q: "Nasz budynek jest zabytkowy. Czy strona może to pokazać?",
        a: "Powinna. Zdjęcia budynku i jego detali, pismo pasujące do jego wieku i kilka zdań jego historii to zwykle najmocniejszy materiał, jaki ma firma w centrum Lemont.",
      },
      {
        q: "Czy pracujecie z firmami spoza centrum?",
        a: "Tak. Z fachowcami, usługami profesjonalnymi i wszystkimi innymi w Lemont i okolicy, a także ze sklepami i restauracjami przy Main i Canal Street.",
      },
      {
        q: "Czy łatwo się spotkać?",
        a: "Tak. Do Lemont jest niedaleko z Mokeny, więc wizytę w Twojej firmie łatwo umówić.",
      },
    ],
    ctaTitle: "Budynek już działa. Resztą zajmiemy się my.",
    ctaBody:
      "Powiedz nam, czym się zajmujesz i kto ma Cię znajdować. Dostaniesz plan i cenę na piśmie oraz jasną odpowiedź, jeśli nie warto tego robić.",
  },

  "web-design-homer-glen": {
    metaTitle: "Projektowanie stron internetowych w Homer Glen, IL",
    metaDescription:
      "Strony internetowe i pozyskiwanie zapytań dla szkółek roślin, firm ogrodniczych i fachowców z Homer Glen, od projektanta z okolicy, który pisze kod i go testuje.",
    lede: "Homer Glen to rzadka miejscowość, która uchwaliła własną ciszę. Jako pierwsza gmina w Illinois i czwarta społeczność na świecie została uznana za International Dark Sky Community - co ma dziwną i przydatną konsekwencję dla każdego, kto tu prowadzi firmę.",
    local: [
      {
        title: "Nikt tu nie wygrywa jaśniejszym szyldem",
        body: "Rozporządzenie o oświetleniu z 2007 roku ma, słowami samej gminy, zwolnić firmy z potrzeby konkurowania o uwagę coraz mocniejszym oświetleniem zewnętrznym. I działa. Oznacza też, że zwykły sposób przekrzykiwania przejeżdżających aut jest dla Ciebie po prostu niedostępny, a krzyczeć musi to, co zostaje.",
      },
      {
        title: "Miejscowość, która uprawia",
        body: "Przy samej Bell Road jest ciąg szkółek roślin i centrów ogrodniczych, a gmina obok przepisów o oświetleniu ma też przepisy o zieleni, ochronie drzew i planowaniu przyjaznym przyrodzie. To miejsce z ugruntowanym wyobrażeniem o sobie, a pasują do niego firmy, które wyglądają, jakby tu należały.",
      },
      {
        title: "Większość roku rozstrzyga się w sześć tygodni",
        body: "Każdy, kto sprzedaje rośliny, ściółkę, koszenie czy sadzenie, wie, że wiosna to cała gra. Bycie łatwym do znalezienia w kwietniu jest warte więcej niż w listopadzie, a formularz, który po cichu przestał działać w marcu, to różnica całego roku, a nie drobna niedogodność.",
      },
      {
        title: "Bez kolejki zgłoszeń i bez opiekuna klienta",
        body: "Jedna osoba buduje stronę, odpowiada na pytania o nią i nadal jest za dwa lata. Dla firmy, w której właściciel sam robi wyceny, to zwykle ważniejsze niż dłuższa lista usług.",
      },
    ],
    faqs: [
      {
        q: "Nasze najbardziej pracowite tygodnie są wiosną. Kiedy zacząć?",
        a: "Najlepiej zimą. Strona powstaje w kilka tygodni, a uruchomienie jej przed sezonem oznacza łapanie pierwszych wyszukiwań w roku zamiast ostatnich.",
      },
      {
        q: "Czy budujecie strony dla szkółek roślin i firm ogrodniczych?",
        a: "Tak. Sezonowe godziny, to, co jest w ofercie, obsługiwany obszar i łatwa prośba o wycenę to rzeczy, które takie strony muszą mieć dobrze, więc są wbudowane od początku.",
      },
      {
        q: "Czy możecie przyjechać do szkółki albo na plac?",
        a: "Tak. Do Homer Glen jest niedaleko z Mokeny, a zobaczenie miejsca zwykle zmienia to, co powstaje.",
      },
    ],
    ctaTitle: "Przed wiosną, a nie w jej trakcie.",
    ctaBody:
      "Powiedz nam, czym się zajmujesz i kiedy zaczyna się Twój sezon. Spokojne miesiące to czas, w którym to się porządnie buduje.",
  },
};
