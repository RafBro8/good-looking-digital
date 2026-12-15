import type { ServiceCopy } from "@/lib/pl-services";

/**
 * The six Grow service pages in Polish, keyed by English slug. Same shape and
 * same number of items as services.ts; pl-services.ts checks both at build
 * time. Written for a Polish-speaking owner in Chicagoland, so the units stay
 * American (feet, miles) and the places keep their English names.
 */
export const growServicesPl: Record<string, ServiceCopy> = {
  "website-design": {
    metaTitle: "Projekt i budowa strony internetowej",
    metaDescription:
      "Strony internetowe na zamówienie dla małych firm z Mokeny i całego Chicagoland. Projektowane od zera, szybkie na telefonie, testowane automatycznie i w całości Twoje.",
    eyebrow: "Strony internetowe",
    title: "Projekt i budowa strony internetowej",
    lede: "Zaprojektowana i zbudowana od zera dla Twojej firmy, a nie przerobiona z szablonu, którego używa już trzech Twoich konkurentów. Szybko się ładuje, dobrze działa na telefonie i jest zbudowana tak, żeby ludzie, którzy Cię potrzebują, mogli Cię znaleźć i do Ciebie zadzwonić.",
    included: [
      {
        title: "Zaprojektowana dla Twojej firmy, a nie wybrana z katalogu",
        body: "Bez kreatora stron, bez gotowego motywu i bez układu, który za pół roku zobaczysz na cudzej stronie. Projekt zaczyna się od tego, czym się zajmujesz, kto ma do Ciebie dzwonić i co klient musi zobaczyć, zanim powierzy Ci zlecenie.",
      },
      {
        title: "Napisana tak, żeby brzmiała jak Ty",
        body: "Większość stron małych firm zawodzi na słowach, a nie na wyglądzie. Teksty powstają z rozmowy o Twojej pracy: Twoich cenach, obszarze, który obsługujesz, i Twoim sposobie tłumaczenia, co robisz. Każde zdanie zatwierdzasz, zanim trafi do internetu.",
      },
      {
        title: "Szybka na telefonie, nawet przy słabym zasięgu",
        body: "Większość klientów znajdzie Cię przez telefon, często stojąc na podjeździe z dwiema kreskami zasięgu. Każda strona jest budowana tak, żeby ładowała się w niecałą sekundę i dała się obsłużyć jedną ręką. To zmierzony cel, a nie nadzieja, i jedna z rzeczy, które testujemy.",
      },
      {
        title: "Zbudowana tak, żeby znaleźli Cię okoliczni klienci",
        body: "Strony mają strukturę, którą wyszukiwarki rzeczywiście potrafią odczytać, z tytułami, opisami i lokalnymi informacjami tam, gdzie powinny być. Razem z profilem firmy w Google to właśnie stawia Cię przed kimś, kto szuka w Twojej okolicy tego, czym się zajmujesz.",
      },
      {
        title: "Przetestowana, więc dalej działa",
        body: "Testy automatyczne sprawdzają części, które przynoszą Ci zlecenia: formularz kontaktowy, numery telefonu i strony, na które trafiają ludzie, po każdej zmianie. Zepsuty formularz wychwytujemy my, a nie klient, który się poddał i zadzwonił do kogoś innego.",
      },
      {
        title: "Twoja od pierwszego dnia",
        body: "Strona, domena i treści należą do Ciebie. Hosting i opieka to osobny plan miesięczny, z którego możesz zrezygnować w każdej chwili, a odejście oznacza po prostu skierowanie domeny gdzie indziej, a nie negocjowanie zwolnienia.",
      },
    ],
    process: [
      {
        title: "Dwudziestominutowa rozmowa",
        body: "Czym się zajmujesz, kto ma do Ciebie dzwonić i co już masz. Jeśli to nie jest dobre dopasowanie, usłyszysz to w tej rozmowie, a nie po fakturze.",
      },
      {
        title: "Najpierw projekt, w Twojej przeglądarce",
        body: "Widzisz prawdziwe strony pod prawdziwym adresem, zanim zacznie się ostateczna budowa. Zmiany na tym etapie nic nie kosztują i właśnie dlatego projekt jest pierwszy.",
      },
      {
        title: "Budowa i testy",
        body: "Strona powstaje, a potem piszemy testy automatyczne dla kroków, które mają znaczenie. Dostajesz link i gorąco zachęcamy do prób jej zepsucia.",
      },
      {
        title: "Uruchomienie",
        body: "Strona działa na Twojej domenie, jest zgłoszona do Google i podłączona tak, że zapytanie trafia do Ciebie mailem kilka sekund po wysłaniu.",
      },
    ],
    notIncluded: [
      "Budżet reklamowy - budujemy strony, na które kierują reklamy, ale kampaniami tutaj nie zarządzamy",
      "Rejestracja domeny, zdjęcia stockowe i subskrypcje zewnętrzne, za które płacisz bezpośrednio i na których nigdy po cichu nie doliczamy marży",
      "Praca, którą naprawdę lepiej wykona duża agencja - wtedy mówimy to wprost, zamiast ją brać",
    ],
    faqs: [
      {
        q: "Ile to trwa?",
        a: "Prosta strona firmowa to zwykle od dwóch do czterech tygodni od pierwszej rozmowy, a większość tego czasu to czekanie na zdjęcia i teksty, a nie sama budowa.",
      },
      {
        q: "Czego właściwie od Ciebie potrzebujemy?",
        a: "Zdjęć Twoich realizacji, Twoich cen i pół godziny przy telefonie. To naprawdę jest wąskie gardło większości projektów - budowa rzadko jest tym, co wszystko wstrzymuje.",
      },
      {
        q: "Co jeśli masz już stronę?",
        a: "Wtedy zaczynamy od sprawdzenia, czy trzeba ją wymienić, czy naprawić. Czasem uczciwa odpowiedź brzmi tak, że strona jest w porządku, a prawdziwy problem polega na tym, że nikt nie może jej znaleźć. To tańsze do rozwiązania i powiemy Ci o tym.",
      },
      {
        q: "Czy możesz samodzielnie edytować teksty?",
        a: "Tak, i nigdy nie zapłacisz za to miesięcznej opłaty. Większe zmiany po prostu nam przesyłasz i zwykle są gotowe w tym samym tygodniu.",
      },
      {
        q: "Czy strona należy do Ciebie?",
        a: "Tak. Strona, domena i treści są Twoje. Jeśli kiedykolwiek odejdziesz, zabierasz je ze sobą - bez przetrzymywania i bez opłaty za eksport.",
      },
    ],
    related: {
      title: "Przenosisz się z innej strony albo platformy?",
      body: "Listy klientów, produkty i rezerwacje rzadko przenoszą się bez problemów. Sprawdzamy Twoje dane przed przeniesieniem i czyścimy to, co trzeba, żeby duplikaty i błędne adresy e-mail zostały po starej stronie.",
      linkText: "Zobacz kontrolę jakości danych →",
    },
    ctaTitle: "Zacznij od dwudziestominutowej rozmowy.",
    ctaBody:
      "Powiedz nam, czym się zajmujesz i kto ma do Ciebie dzwonić. Dostaniesz plan i cenę na piśmie, a nie broszurę.",
  },

  "logo-design": {
    metaTitle: "Logo i identyfikacja marki",
    metaDescription:
      "Projekt logo, kolorów i krojów pisma dla małych firm z Mokeny i całego Chicagoland. Rysowane tak, żeby działało na drzwiach busa, na tablicy przed domem i na zdjęciu profilowym. W cenie budowy strony.",
    eyebrow: "Branding",
    title: "Logo i identyfikacja marki",
    lede: "Znak, który jest czytelny w rozmiarze zdjęcia profilowego i nadal dobrze wygląda na trzy stopy szerokości na boku busa. Do tego pasujące kolory i kroje pisma, żeby wszystko z Twoją nazwą wyglądało, jakby pochodziło z jednej firmy.",
    included: [
      {
        title: "Znak, który przetrwa każdy rozmiar",
        body: "Sprawdzianem nie jest to, jak logo wygląda na ekranie projektanta. Chodzi o to, czy da się je odczytać z tablicy po drugiej stronie ulicy, z drzwi busa jadącego czterdzieści mil na godzinę i pomniejszone do kółka na profilu na Facebooku. To trzy różne problemy i logo jest rysowane tak, żeby poradziło sobie z każdym z nich.",
      },
      {
        title: "Kolory i pismo, nie tylko logo",
        body: "Samo logo to jeszcze nie identyfikacja. Dostajesz niewielką paletę kolorów i parę krojów pisma dobranych do znaku, żeby faktura, szyld i strona wyglądały jak jedna firma, a nie trzy, które przypadkiem mają tę samą nazwę.",
      },
      {
        title: "Czytelne w jednym kolorze",
        body: "Są miejsca, gdzie masz do dyspozycji dokładnie jeden kolor: pieczątka, haft na koszulce, wycinana folia, ogłoszenie w gazecie. Logo, które rozpada się w czerni i bieli, nigdy nie było skończone, więc Twoje sprawdzamy w ten sposób, zanim ktokolwiek je zatwierdzi.",
      },
      {
        title: "Każdy plik, o który ktoś Cię poprosi",
        body: "Pliki wektorowe do wszystkiego, co drukowane, żeby drukarnia mogła je powiększyć dowolnie bez rozmytych krawędzi. Wersje w jednym kolorze. Grafiki w odpowiednich rozmiarach do profili społecznościowych. Wszystko w opisanym folderze, żeby nigdy nie trzeba było zgadywać, który plik wysłać.",
      },
      {
        title: "W całości Twoje",
        body: "Projekt i pliki źródłowe należą do Ciebie. Bez licencji, bez rocznej opłaty i bez pytania o pozwolenie, zanim umieścisz logo na czymkolwiek.",
      },
    ],
    process: [
      {
        title: "Czym się naprawdę zajmujesz",
        body: "Dwadzieścia minut przy telefonie o pracy, klientach i o tym, kto jeszcze o nich walczy. Najbardziej przydatny materiał bierze się z tego, jak opowiadasz o zleceniach, które lubisz, a nie z tablicy inspiracji.",
      },
      {
        title: "Dwa lub trzy kierunki",
        body: "Propozycje, które naprawdę się od siebie różnią, a nie jeden prawdziwy pomysł otoczony dwoma słabymi, żeby lepiej wypadł.",
      },
      {
        title: "Dopracowanie wybranego",
        body: "Odstępy, grubość linii, zachowanie w małym rozmiarze i w jednym kolorze. Na tym etapie wstępny pomysł staje się czymś, co możesz zanieść do firmy robiącej szyldy.",
      },
      {
        title: "Przekazanie",
        body: "Pełen komplet opisanych plików z krótką notatką, którą wersję wysyłać dokąd.",
      },
    ],
    notIncluded: [
      "Sprawdzanie i rejestracja znaku towarowego - niczego świadomie nie kopiujemy, ale prawne sprawdzenie nazwy to zadanie dla prawnika od znaków towarowych, a nie dla nas",
      "Jakikolwiek druk - projekt dostajesz gotowy do druku i zanosisz go do drukarni albo firmy od szyldów, którą wolisz",
      "Zmiana wizerunku firmy, która ma już szyldy, oklejone auta i druki w obiegu - to znacznie większe zadanie niż to",
    ],
    faqs: [
      {
        q: "Czy branding naprawdę jest w cenie?",
        a: "Tak. Nowa strona z logo, które do niej nie pasuje, to połowa roboty, więc branding przychodzi razem z budową strony, a nie jest sprzedawany obok. Wycena strony obejmuje jedno i drugie.",
      },
      {
        q: "Co jeśli masz już logo?",
        a: "Wtedy go używamy. Praca polega na tym, żeby było porządnie przygotowane: formaty plików, o które ktoś Cię poprosi, pasująca paleta i pismo oraz wersja w jednym kolorze, jeśli jeszcze jej nie masz. To zwykle szybsze i tańsze niż zaczynanie od nowa i powiemy Ci o tym, zamiast namawiać na nowy projekt.",
      },
      {
        q: "Ile propozycji dostaniesz?",
        a: "Dwa lub trzy prawdziwe kierunki, a potem porządne dopracowanie tego, który wybierzesz. Nie pięćdziesiąt miniaturek - to utrudnia decyzję, zamiast ją ułatwiać.",
      },
      {
        q: "Czy logo może trafić na auto albo duży szyld?",
        a: "Tak, i właśnie do tego są pliki wektorowe - firma oklejająca auta albo robiąca szyldy poprosi dokładnie o nie. Warto jednak od razu wspomnieć o oklejeniu auta, bo to zmienia, jak szeroki powinien być znak.",
      },
      {
        q: "Czy logo należy do Ciebie?",
        a: "Tak, w całości, razem z plikami źródłowymi. Bez licencji i bez rocznej opłaty.",
      },
    ],
    ctaTitle: "Pokaż nam, czym się zajmujesz.",
    ctaBody:
      "Opowiedz nam o swojej pracy i o klientach, których chcesz mieć więcej. Dostaniesz prawdziwe propozycje i cenę na piśmie, a nie tablicę inspiracji.",
  },

  "lead-capture": {
    metaTitle: "Obsługa zapytań i przypomnienia",
    metaDescription:
      "Baza danych za Twoim formularzem kontaktowym, SMS, który dociera do Ciebie w kilka sekund, potwierdzenie dla klienta i przypomnienie, jeśli nikt nie oddzwonił. Działa na tej stronie już dziś.",
    eyebrow: "Obsługa zapytań",
    title: "Obsługa zapytań i przypomnienia",
    lede: "Najdroższe zapytanie to to, które przyszło i na które nikt nie odpowiedział. Reklama była już opłacona, klient był już zainteresowany, a potem wiadomość trafiła do spamu albo została przeczytana na telefonie między zleceniami i zapomniana. To wszystko, co dzieje się po tym, jak ktoś postanowi się z Tobą skontaktować.",
    included: [
      {
        title: "Zaczynamy od formularza, który już masz",
        body: "Budowa strony obejmuje formularz kontaktowy, który działa, jest przetestowany i wysyła Ci maile. Nic z tego go nie zastępuje. To, co poniżej, to cała maszyneria za nim: gdzie zapytanie jest przechowywane, jak szybko się o nim dowiadujesz, co słyszy Twój klient i co się dzieje, jeśli nikt nie oddzwoni.",
      },
      {
        title: "Zapisane, a nie tylko wysłane mailem",
        body: "E-mail to miejsce, w którym zapytania giną: filtr spamu, pełna skrzynka, zły moment. Każde zapytanie najpierw trafia do bazy danych, więc mail, który nie dotarł, przestaje być sposobem na utratę zlecenia.",
      },
      {
        title: "SMS, a nie tylko e-mail",
        body: "Strona wysyła Ci maila. Ta usługa dodatkowo wysyła SMS w chwili wysłania formularza, z tym, czego potrzebujesz, żeby oddzwonić. Nie dzienne podsumowanie i nie panel, o którego otwieraniu trzeba pamiętać.",
      },
      {
        title: "Twój klient od razu dostaje odpowiedź",
        body: "Wysyłamy automatyczne potwierdzenie, więc nikt nie zastanawia się, czy formularz zadziałał. Cisza po wysłaniu formularza to dokładnie ten powód, dla którego ludzie piszą do trzech firm zamiast do jednej.",
      },
      {
        title: "Przypomnienie, jeśli nikt nie oddzwonił",
        body: "Gdy zapytanie czeka bez odpowiedzi dłużej, niż ustalisz, dostajesz przypomnienie - raz, w godzinach pracy, nigdy w nocy. Jedno, bo przypomnienie przychodzące co godzinę zostaje wyciszone, a wyciszone przypomnienie niczego nie chroni.",
      },
      {
        title: "Wiesz, skąd przyszli",
        body: "Zapytanie z tablicy przed domem, z wizytówki w Google i z posta na Facebooku wygląda w zapisie inaczej, więc możesz sprawdzić, które z nich naprawdę są warte swoich pieniędzy.",
      },
    ],
    process: [
      {
        title: "Ustalamy, co musisz wiedzieć",
        body: "Które pytania naprawdę pomagają Ci wycenić zlecenie, a które tylko kosztują Cię zapytania. Zwykle jest ich mniej, niż się wydaje.",
      },
      {
        title: "Budowa i podłączenie",
        body: "Formularz, zapis, powiadomienie i potwierdzenie, połączone i przetestowane od początku do końca, a nie założone na wiarę.",
      },
      {
        title: "Zasady przypomnień",
        body: "Jak długo zapytanie może czekać, zanim dostaniesz przypomnienie, i w jakich godzinach przypomnienie może przyjść.",
      },
      {
        title: "Dopasowanie na prawdziwych zapytaniach",
        body: "Prawdziwe zapytania zachowują się inaczej niż testowe. Progi warto skorygować, gdy ruch jest prawdziwy, a nie zgadywać ich z góry.",
      },
    ],
    notIncluded: [
      "Reklama - to nie sprawia, że zapytania się pojawiają, tylko pilnuje, żeby żadne z tych, które dostajesz, nie zginęło",
      "Zastąpienie systemu CRM, którego już używasz - podłączenie do niego to praca automatyzacyjna i wyceniamy ją osobno",
      "Odpowiadanie na zapytania, które pozostaje częścią, którą możesz zrobić tylko Ty",
    ],
    faqs: [
      {
        q: "Czy to to samo co reklama?",
        a: "Nie, i warto tę różnicę jasno postawić. Reklama sprawia, że ktoś dowiaduje się o Twoim istnieniu. To jest to, co dzieje się, gdy już zdecydował się z Tobą skontaktować. Nie sprawiamy, że zapytania się pojawiają - pilnujemy, żeby żadne nie zginęło.",
      },
      {
        q: "Czy to gdzieś naprawdę działa, czy to tylko obietnica?",
        a: "Działa na tej stronie. Formularz, przez który się z nami kontaktujesz, jest tym samym formularzem, z tym samym zapisem, tym samym powiadomieniem i tym samym przypomnieniem. Ścieżka zapytania jest tu objęta testami automatycznymi i dzięki temu wiemy, że wciąż działa, zamiast to zakładać.",
      },
      {
        q: "Co jeśli i tak przegapisz powiadomienie?",
        a: "Właśnie po to jest przypomnienie. Jeśli zapytanie czeka bez odpowiedzi dłużej niż ustalony próg, dowiesz się o tym - raz, w godzinach, które ustalisz. Ma mówić, że coś umknęło, a nie Cię poganiać.",
      },
      {
        q: "Gdzie trafiają dane Twojego klienta?",
        a: "Do bazy danych, do której dostęp masz tylko Ty, i nigdzie indziej. Nie są sprzedawane, nie służą do reklam i nie są nikomu udostępniane. Do wszystkiego, co dla Ciebie zbudujemy, dołączamy politykę prywatności, która dokładnie opisuje, co się z nimi dzieje, a nie gotowy tekst skopiowany skądinąd.",
      },
      {
        q: "Czy da się sprawdzić, która tablica albo strona przyniosła telefon?",
        a: "Tak. Źródło zapytania jest zapisywane razem z nim, więc kod QR na tablicy przed domem i link w wizytówce Google da się potem od siebie odróżnić. Tak sprawdzasz, w co warto dalej inwestować.",
      },
    ],
    ctaTitle: "Przestań tracić zapytania, za które już płacisz.",
    ctaBody:
      "Powiedz nam, jak dziś docierają do Ciebie zapytania i gdzie Twoim zdaniem giną. Dostaniesz plan i cenę na piśmie.",
  },

  "google-business-profile": {
    metaTitle: "Profile firmy: Google, Facebook, Instagram, Yelp, Nextdoor",
    metaDescription:
      "Profil firmy w Google, Facebook, Instagram, Yelp i Nextdoor dla małych firm z Mokeny i całego Chicagoland. Na Twoje nazwisko, zweryfikowane i zgodne z Twoją stroną. Cały zestaw albo tylko te, których potrzebujesz.",
    eyebrow: "Profile firmy",
    title: "Bądź widoczny wszędzie",
    lede: "Google, Facebook, Instagram, Yelp i Nextdoor, założone na Ciebie i zgodne z Twoją stroną, żeby wszędzie, gdzie ktoś z okolicy Cię szuka, znalazł prawdziwą firmę z właściwym numerem. Weź cały zestaw albo tylko te, których Ci brakuje.",
    included: [
      {
        title: "Pięć miejsc, jedna spójna firma",
        body: "Profil firmy w Google, strona firmowa na Facebooku, Instagram, Yelp i Nextdoor. Każdy ma tę samą nazwę, telefon, godziny, obszar działania i opis co Twoja strona, więc klienci i wyszukiwarki widzą jedną firmę, a nie pięć trochę różnych.",
      },
      {
        title: "Cały zestaw albo tylko to, czego potrzebujesz",
        body: "Masz już Google i Facebooka? Zakładamy resztę. Chcesz tylko Nextdoor albo tylko Yelp? To też działa. Pakiet to najprostszy sposób, żeby być wszędzie naraz, ale każdą platformę można założyć osobno.",
      },
      {
        title: "Profil w Google, porządnie ustawiony",
        body: "Kategorie, obszar działania, godziny, opis, usługi i zdjęcia. To Google sprawia, że ktoś do Ciebie dzwoni, a większość jego wartości siedzi w kategorii i obszarze działania, czyli w dwóch rzeczach najczęściej ustawianych źle.",
      },
      {
        title: "Zweryfikowane, czyli to, co ludzie porzucają",
        body: "Niezweryfikowany profil prawie się nie wyświetla, a każda platforma sama wybiera sposób weryfikacji, zamiast dać Ci wybór. Zaczynamy wcześnie i doprowadzamy do końca, bo to krok, który większość ludzi zaczyna i nigdy nie kończy.",
      },
      {
        title: "Zdjęcia, które naprawdę pracują",
        body: "Do profili z prawdziwymi zdjęciami ludzie zgłaszają się częściej niż do tych bez zdjęć. Podpowiemy, które zdjęcia warto zrobić i mniej więcej skąd, co zwykle jest mniejszym wysiłkiem, niż się wydaje.",
      },
      {
        title: "Profile należą do Ciebie. Hasła zostają u Ciebie.",
        body: "Każda strona jest zakładana na Twoje konto, a hasła zostają u Ciebie. Gdzie platforma pozwala właścicielowi dodać menedżera, pracujemy w ten sposób. Gdzie nie pozwala, zakładamy wszystko razem z Tobą, więc Twój login nigdy nie wychodzi z Twoich rąk. Jeśli przestaniemy współpracować, zostają Ci strony, opinie i cała historia.",
      },
    ],
    process: [
      {
        title: "Zbieramy informacje",
        body: "Godziny, obszar działania, kategorie pasujące do tego, czym się naprawdę zajmujesz, platformy, które już masz, i krótka lista zdjęć wartych zrobienia.",
      },
      {
        title: "Zakładamy i weryfikujemy",
        body: "Strony powstają i zaczyna się weryfikacja. Trzeba być wtedy pod telefonem, bo każda platforma sprawdza, że to naprawdę Ty: pocztówką, telefonem albo krótkim filmem. To najwolniejszy etap, więc zaczyna się pierwszy.",
      },
      {
        title: "Porządnie je uzupełniamy",
        body: "Opis, usługi, zdjęcia i najczęstsze pytania, napisane wszędzie tak samo. Pusta zweryfikowana strona jest tylko trochę lepsza niż żadna.",
      },
      {
        title: "Przekazanie",
        body: "Dostęp potwierdzony jako Twój na każdej platformie i jednostronicowa notatka, jak publikować na każdej z nich i co warto publikować.",
      },
    ],
    notIncluded: [
      "Publikowanie, tworzenie treści i prowadzenie stron później. To tylko założenie, więc nie ma stałej opłaty i nie musisz oczekiwać od nas dalszej obsługi",
      "Reklamy w Google, na Facebooku, w Yelp czy gdziekolwiek indziej, w tym pakiety reklamowe, z którymi Yelp lubi dzwonić do nowych firm",
      "Odpowiadanie na opinie, ich usuwanie i spory o nie, które są sprawą między Tobą a platformą",
    ],
    faqs: [
      {
        q: "Czy można założyć tylko jedną platformę?",
        a: "Tak. Pakiet obejmuje wszystkie pięć, ale każdą można założyć osobno. Jeśli masz już Google i Facebooka, zakładamy resztę. Jeśli chcesz tylko Yelp albo Nextdoor, robimy tylko to. Powiedz nam, co masz, a wycena będzie do tego dopasowana.",
      },
      {
        q: "Czy będziecie potem publikować za mnie?",
        a: "Nie. To tylko założenie. Twoje strony są gotowe do użytku, a notatka przy przekazaniu pokazuje, jak publikować na każdej z nich, ale nie prowadzimy Twoich kont, więc nie ma za co stale płacić.",
      },
      {
        q: "Do kogo należą strony?",
        a: "Do Ciebie, zawsze, i od początku są zakładane na Ciebie. Hasła zostają u Ciebie, a Good Looking Digital ma tylko taki dostęp, jakiego wymaga praca. Jeśli przestaniemy współpracować, zostają Ci strony, opinie i cała historia.",
      },
      {
        q: "Ile trwa weryfikacja?",
        a: "Zwykle kilka dni, czasem kilka tygodni, i zależy od platformy. Każda wybiera własną metodę: pocztówkę, telefon albo krótki film, a Ty musisz przy tym być. Dlatego weryfikacja zaczyna się na początku, a nie na końcu.",
      },
      {
        q: "Co jeśli ktoś już założył profil Twojej firmy?",
        a: "Wtedy przejmujemy go na Ciebie, zamiast zakładać drugi. Zdublowane profile działają na Twoją niekorzyść, bo platforma dzieli sygnały między nie i żaden nie radzi sobie tak dobrze jak jeden.",
      },
      {
        q: "Czy to wyniesie Cię na szczyt Google?",
        a: "Nikt nie może tego obiecać, a kto obiecuje, ten zgaduje. Porządnie ustawiony profil sprawia, że możesz się pojawić, gdy ktoś z okolicy szuka tego, czym się zajmujesz. Możliwość pojawienia się to nie to samo co pierwsze miejsce, a odległość między nimi to głównie opinie i czas.",
      },
    ],
    ctaTitle: "Bądź tam, gdzie Cię szukają.",
    ctaBody:
      "Powiedz nam, które platformy już masz i jakie miejscowości obsługujesz. Dostaniesz stałą wycenę za cały zestaw albo tylko za te, których Ci brakuje.",
  },

  "qr-signage": {
    metaTitle: "Kody QR na tablice i auta",
    metaDescription:
      "Kod QR prowadzący na Twoją własną domenę, krótki link ze śledzeniem i strona, którą otwiera. W formacie wektorowym, więc da się go powiększyć na każdą tablicę. Drukujesz, gdzie chcesz.",
    eyebrow: "Marketing QR",
    title: "Kody QR, które dalej działają",
    lede: "Większość tablic przed domem kończy się numerem telefonu, pod który nikt nie dzwoni. Kod QR zamienia osobę stojącą na chodniku w zapytanie, zanim zdąży odejść - ale tylko wtedy, gdy prowadzi w miejsce warte odwiedzenia i gdy nikt inny nie może go wyłączyć. Oferujemy to na stronach, które zbudowaliśmy albo hostujemy, bo link ze śledzeniem musi działać na Twojej własnej domenie.",
    included: [
      {
        title: "Kod jako plik wektorowy",
        body: "W formacie SVG, więc da się go przeskalować od wizytówki do drzwi busa bez rozmycia krawędzi. PNG z darmowego generatora to stała siatka pikseli, a powiększony do rozmiaru tablicy zlewa się na brzegach - i właśnie to sprawia, że aparat nie może go odczytać.",
      },
      {
        title: "Prowadzi na Twoją domenę, a nie cudzą",
        body: "Darmowe strony z kodami QR zwykle przekierowują przez własny serwer. Gdy taka usługa wygaśnie, zacznie pobierać opłaty albo po prostu zniknie, każda wydrukowana tablica przestaje działać. Twój kod prowadzi na Twój własny adres, więc nikt inny nie trzyma drugiego końca.",
      },
      {
        title: "Krótki link, dlatego skanuje się z daleka",
        body: "Im więcej znaków zawiera kod, tym więcej ma kwadracików i tym mniejszy jest każdy z nich przy tym samym rozmiarze wydruku. Krótka ścieżka skanuje się mniej więcej z dwa razy większej odległości niż ten sam kod z parametrami śledzenia, dlatego śledzenie siedzi w samym linku, zamiast ciągnąć się na jego końcu.",
      },
      {
        title: "Wiesz, która tablica przyniosła który telefon",
        body: "Każdy kod dostaje własną krótką ścieżkę, więc tablicę przy jednej drodze i ulotkę zostawioną w sklepie z narzędziami da się potem od siebie odróżnić. Tak sprawdzasz, co warto powtórzyć.",
      },
      {
        title: "Strona zbudowana w jednym celu",
        body: "Kod otwiera stronę o ofercie z tablicy, a nie Twoją stronę główną. Ktoś, kto zeskanował tablicę o czyszczeniu rynien, powinien trafić na czyszczenie rynien, a nie do menu wszystkiego, czym się zajmujesz.",
      },
      {
        title: "Liczby, o które zapyta drukarnia",
        body: "Minimalna szerokość wydruku dla odległości, z której kod ma być czytany, ile wolnego miejsca potrzebuje wokół siebie i dlaczego logo nie może iść przez środek. Przekaż to temu, kto robi tablicę.",
      },
    ],
    process: [
      {
        title: "Wybierz jedną ofertę",
        body: "Kod, który otwiera menu, słabo sprzedaje. Zanim cokolwiek się wydarzy, zdecyduj, o czym jest ta jedna tablica.",
      },
      {
        title: "Budowa strony i krótkiego linku",
        body: "Strona w jednym celu, szybka na telefonie trzymanym jedną ręką przy krawężniku, za krótką ścieżką, która zapisuje, skąd przyszło skanowanie.",
      },
      {
        title: "Generowanie i sprawdzenie kodu",
        body: "Plik wektorowy, korekcja błędów dobrana do warunków na zewnątrz, zachowany wolny margines. Potem wydruk w kilku rozmiarach i prawdziwe skanowanie z odległości, bo obliczenia to tylko wskazówka, a sprawdzianem jest prawdziwy telefon.",
      },
      {
        title: "Dalej działasz Ty",
        body: "Plik i liczby są Twoje. Firma od tablic wstawia go do projektu albo samodzielnie dodajesz go do zamówienia naklejek.",
      },
    ],
    notIncluded: [
      "Projekt i układ tablicy - dostajesz kod i wymiary, a projekt robi Twoja firma od tablic, która robi to codziennie i zwykle wlicza to do zamówienia druku",
      "Druk, same tablice, ich rozstawienie i każde pozwolenie, którego wymaga Twoja miejscowość",
      "Formularz, zapis, powiadomienia i przypomnienia za stroną, czyli pozyskiwanie zapytań, wyceniane osobno",
    ],
    faqs: [
      {
        q: "Po co płacić, skoro generatory kodów QR są darmowe?",
        a: "Bo kod to łatwa część i nie za niego płacisz. Darmowy generator daje obrazek z pikseli prowadzący przez cudze przekierowanie, bez możliwości sprawdzenia, która tablica przyniosła który telefon. Płacisz za link na własnej domenie, którego nikt nie wyłączy, za stronę wartą odwiedzenia i za wiedzę, która tablica zadziałała.",
      },
      {
        q: "Czy projektujecie samą tablicę?",
        a: "Nie. Dostajesz kod jako skalowalny plik i potrzebne wymiary, a układ robi Twoja firma od tablic - robi to cały dzień i większość wlicza to do zamówienia druku. Dzięki temu możesz swobodnie porównywać ceny i nikt nie dolicza marży do druku.",
      },
      {
        q: "Jak duży musi być kod?",
        a: "Mniej więcej jedna dziesiąta odległości, z której ma być czytany, więc kod czytany z dziesięciu stóp powinien mieć około stopy szerokości. Warto to wiedzieć przed zamówieniem: kod na tablicy przed domem działa na kogoś, kto przechodzi obok, i nigdy nie zadziała na kogoś, kto przejeżdża obok.",
      },
      {
        q: "Czy można zmienić, dokąd prowadzi, po wydrukowaniu?",
        a: "Tak, i właśnie po to działa na Twojej domenie. Wydrukowana tablica nigdy nie musi się zmieniać - to, co otwiera, może, tak często, jak chcesz, łącznie z sezonową ofertą i powrotem do poprzedniej.",
      },
      {
        q: "Czy to działa, jeśli Twoja strona jest na Wixie albo Squarespace?",
        a: "Zwykle nie i lepiej powiedzieć to od razu. Krótki link ze śledzeniem trzeba dodać do Twojej własnej strony, a to wymaga kontroli, której te kreatory nie dają. Najlepiej działa na stronie, którą zbudowaliśmy albo hostujemy.",
      },
    ],
    ctaTitle: "Daj tablicy miejsce warte odwiedzenia.",
    ctaBody:
      "Powiedz nam, jaka to oferta i z jakiej odległości kod ma być czytany. Dostaniesz kod, link za nim i stronę, którą otwiera.",
  },

  "hosting-and-care": {
    metaTitle: "Hosting i opieka nad stroną",
    metaDescription:
      "Hosting, monitorowanie, aktualizacje bezpieczeństwa i drobne zmiany na stronach małych firm. Trzy plany miesięczne, z miesiąca na miesiąc, i odpowiada ta sama osoba, która stronę zbudowała.",
    eyebrow: "Opieka",
    title: "Hosting i opieka nad stroną",
    lede: "Strona internetowa to nie mebel. Wszystko wokół niej się zmienia: przeglądarki, certyfikaty, oprogramowanie pod spodem, usługi, z którymi jest połączona. Strona, o którą nikt nie dba, przestaje działać po cichu, a nie z hukiem. To jest to, co utrzymuje ją w działaniu, i ktoś, kto odbiera, gdy coś przestaje działać.",
    included: [
      {
        title: "Hosting, który naprawdę jest szybki",
        body: "Strona serwowana z sieci rozproszonej, blisko osoby, która ją otwiera, z certyfikatem, który odnawia się sam. Nie tani serwer współdzielony trzy stany dalej z czterystoma innymi stronami.",
      },
      {
        title: "Natychmiastowe przywrócenie poprzedniej wersji",
        body: "Jeśli aktualizacja coś zepsuje, poprzednia wersja wraca w niecałą minutę. To wynika ze sposobu, w jaki strona jest wdrażana, a nie z obietnicy szybkiej pracy pod presją.",
      },
      {
        title: "Monitorowanie dostępności strony",
        body: "Sprawdzana co kilka minut z miejsca, które nie jest nami, bo strona raportująca o własnym zdrowiu to stróż śpiący przy biurku. Jeśli przestanie odpowiadać, dowiemy się o tym przed Tobą.",
      },
      {
        title: "Aktualizacje bezpieczeństwa i zależności",
        body: "Oprogramowanie, na którym stoi strona, dostaje poprawki. Zostawione na rok staje się najłatwiejszą drogą do środka - a zdecydowana większość zniszczonych stron małych firm była po prostu nieaktualna.",
      },
      {
        title: "Drobne zmiany w cenie",
        body: "Teksty, ceny, zdjęcia, godziny otwarcia, nowa osoba w zespole. Po prostu nam to prześlij, zamiast o dziewiątej wieczorem zastanawiać się, jak to zrobić samemu.",
      },
      {
        title: "Człowiek, który odbiera",
        body: "Ta sama osoba, która stronę zbudowała. Nie kolejka zgłoszeń i nie młodszy pracownik czytający instrukcję napisaną przez kogoś, kto już odszedł.",
      },
    ],
    notIncluded: [
      "Reklama i prowadzenie kampanii w jakiejkolwiek formie",
      "Większe nowe funkcje albo przeprojektowanie, które wyceniamy jako projekty, a nie wliczamy w plan miesięczny",
      "Subskrypcje zewnętrzne, które masz bezpośrednio, takie jak domena, system rezerwacji czy zdjęcia stockowe",
    ],
    faqs: [
      {
        q: "Jakie są plany?",
        a: "Trzy, a to, co obejmuje każdy z nich, opisujemy na stronie Wycena. Cenę miesięczną dostajesz ustaloną razem z wyceną. W skrócie: Essential utrzymuje stronę w działaniu i aktualną, Growth zmienia ją razem z firmą, a Care+ jest dla strony albo aplikacji, która codziennie wykonuje prawdziwą pracę.",
      },
      {
        q: "Czy musisz brać plan opieki?",
        a: "Nie. Strona jest Twoja i możesz ją hostować samodzielnie albo u kogokolwiek innego. Rezygnujesz wtedy z monitorowania, aktualizacji i osoby, która odbiera, co jest całkiem rozsądną zamianą - aż do poranka, w którym coś się zepsuje.",
      },
      {
        q: "Czy możesz zrezygnować?",
        a: "Tak, z miesiąca na miesiąc, a strona zostaje Twoja. Odejście oznacza skierowanie domeny gdzie indziej, a nie negocjowanie z kimkolwiek zwolnienia.",
      },
      {
        q: "Co jeśli strona padnie o drugiej w nocy?",
        a: "Monitorowanie to zauważy i wyśle alert. To, czy zostanie naprawiona o drugiej w nocy, zależy od tego, co się zepsuło i jaki masz plan. Ta firma działa obok pracy na pełen etat i mówimy to tutaj wprost, zamiast udawać całodobowe wsparcie.",
      },
      {
        q: "Czy są kopie zapasowe?",
        a: "Sama strona żyje w systemie kontroli wersji, więc każdą poprzednią wersję da się przywrócić. Gdzie za stroną stoi baza danych, Atlas robi codzienną automatyczną kopię, której nie da się wyłączyć, więc odtworzyć można zarówno dane, jak i kod.",
      },
    ],
    ctaTitle: "Niech dalej działa.",
    ctaBody:
      "Powiedz nam, co masz i gdzie jest teraz hostowane. Dostaniesz jasną odpowiedź, który plan pasuje, albo że żadnego nie potrzebujesz.",
  },
};
