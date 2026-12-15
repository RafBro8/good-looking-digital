/**
 * The signing page in both languages.
 *
 * The English steps and install notes stay in site.ts as `signing`, worded to
 * match sealmark.app. The Polish install notes name the menu items as a
 * Polish browser or phone shows them ("Do ekranu początkowego"), because
 * that is what a Polish reader has to find. The tool itself is English, and
 * the Polish page says so next to the button.
 */

import type { Locale } from "@/lib/i18n";
import { sameShape, type Widen } from "@/lib/pl-shape";
import { signing } from "@/lib/site";

export const signingPl: Widen<typeof signing> = {
  metaTitle: "Podpisz dokument",
  metaDescription:
    "Podpisz PDF w przeglądarce - bez drukarki, skanera, konta i opłat. Twój dokument nigdy nie jest nigdzie wysyłany. Zbudowane przez Good Looking Digital, bezpłatne dla każdego.",
  eyebrow: "Podpis",
  title: "Bez drukarki. Bez skanera. Bez konta.",
  lede: "Jeśli wysłaliśmy Ci umowę, tutaj ją podpiszesz. Otwórz narzędzie, umieść swój podpis i zapisz plik z powrotem na swoim urządzeniu. To nic nie kosztuje, a Twój dokument nigdy nie opuszcza przeglądarki.",
  toolUrl: signing.toolUrl,
  toolName: signing.toolName,
  steps: [
    {
      title: "Otwórz narzędzie i wybierz dokument",
      body: "Plik PDF albo zdjęcia papierowego dokumentu. Jeśli masz plik Word lub Pages, najpierw zapisz go jako PDF - narzędzie pokaże, jak to zrobić.",
    },
    {
      title: "Dodaj podpis i datę",
      body: "Narysuj podpis albo wybierz styl, przeciągnij go we właściwe miejsce i dodaj datę. Nic nie jest przy tym nigdzie wysyłane.",
    },
    {
      title: "Zapisz plik na swoim urządzeniu",
      body: "Dostajesz podpisany PDF i plik do weryfikacji dokumentu, który dowodzi, że dokument nie został od tego czasu zmieniony. Odeślij nam oba i gotowe.",
    },
  ],
  install: [
    {
      where: "Chrome lub Edge na komputerze",
      how: "Kliknij ikonę instalacji po prawej stronie paska adresu. Jeśli jej nie ma, otwórz menu przeglądarki i poszukaj opcji „Zainstaluj”.",
    },
    {
      where: "Safari na Macu",
      how: "Menu Plik, a potem „Dodaj do Docka”.",
    },
    {
      where: "iPhone lub iPad",
      how: "Stuknij przycisk Udostępnij, a potem „Do ekranu początkowego”.",
    },
    {
      where: "Android",
      how: "Otwórz menu przeglądarki, a potem „Zainstaluj aplikację” albo „Dodaj do ekranu głównego”.",
    },
  ],
  privacy: [
    "Twój dokument nigdy nie jest nigdzie wysyłany. Otwierasz go, podpisujesz i zapisujesz we własnej przeglądarce.",
    "Nie trzeba zakładać konta ani płacić, a instalować coś trzeba tylko wtedy, gdy chcesz.",
    "Każdy podpisany plik zawiera zapis, który dowodzi, że nie zmienił się od chwili podpisania.",
  ],
};

sameShape(signing, signingPl, "signingPl");

/** The page's own words, which used to sit in the page file. */
export const signWords: Record<
  Locale,
  {
    open: string;
    opensIn: (tool: string) => string;
    howEyebrow: string;
    howTitle: string;
    installEyebrow: string;
    installTitle: string;
    installBody: string;
    installNote: string;
    whyEyebrow: string;
    whyTitle: string;
    whyNote: string;
    businessEyebrow: string;
    businessTitle: string;
    businessBody: string;
    businessCta: string;
    stuck: string;
    stuckLink: string;
    stuckCall: (phone: string) => string;
  }
> = {
  en: {
    open: "Open the signing tool",
    opensIn: (tool) => `Opens ${tool} in a new tab. Free, no sign-up.`,
    howEyebrow: "How it works",
    howTitle: "Three steps, no account.",
    installEyebrow: "Keep it on your device",
    installTitle: "Install it once and it works offline.",
    installBody:
      "You never have to install anything, and the tool works perfectly well in a browser tab. But if you sign things often, installing it puts an icon on your computer or phone. It then opens in its own window and keeps working with no internet connection at all.",
    installNote:
      "Every browser hides this in a different place, which is why it is worth spelling out.",
    whyEyebrow: "Why we point you here",
    whyTitle: "Your contract is nobody else’s business.",
    whyNote:
      "Most signing services upload your document to their servers to work. This one does not: the file is processed in your browser and is never sent to a server. We built it that way on purpose, and we built it ourselves.",
    businessEyebrow: "For businesses",
    businessTitle: "Want signing built into your own website?",
    businessBody:
      "We can put it on your site under your own branding, with your documents ready to go and the signed file sent wherever it needs to land. It is the same tool you just used, which is one way of showing what we build.",
    businessCta: "Talk to us about it",
    stuck: "Signing something we sent you, and stuck?",
    stuckLink: "Tell us",
    stuckCall: (phone) => `or call ${phone} and we will walk you through it.`,
  },
  pl: {
    open: "Otwórz narzędzie do podpisu",
    opensIn: (tool) =>
      `Otwiera ${tool} w nowej karcie. Bezpłatnie, bez rejestracji. Samo narzędzie jest po angielsku.`,
    howEyebrow: "Jak to działa",
    howTitle: "Trzy kroki, bez konta.",
    installEyebrow: "Na stałe na Twoim urządzeniu",
    installTitle: "Zainstaluj raz, a zadziała bez internetu.",
    installBody:
      "Nie musisz niczego instalować, a narzędzie świetnie działa w karcie przeglądarki. Jeśli jednak często coś podpisujesz, instalacja doda ikonę na komputerze lub telefonie. Narzędzie otworzy się wtedy we własnym oknie i będzie działać nawet bez połączenia z internetem.",
    installNote:
      "Każda przeglądarka chowa tę opcję w innym miejscu, dlatego warto to rozpisać.",
    whyEyebrow: "Dlaczego właśnie tutaj",
    whyTitle: "Twoja umowa to wyłącznie Twoja sprawa.",
    whyNote:
      "Większość serwisów do podpisywania wysyła Twój dokument na swoje serwery. Ten tego nie robi: plik jest przetwarzany w przeglądarce i nie jest przesyłany na serwer. Zbudowaliśmy go tak celowo i zbudowaliśmy go sami.",
    businessEyebrow: "Dla firm",
    businessTitle: "Chcesz mieć podpisywanie na własnej stronie?",
    businessBody:
      "Możemy umieścić je na Twojej stronie, pod Twoją marką, z gotowymi dokumentami i z podpisanym plikiem wysyłanym tam, gdzie powinien trafić. To samo narzędzie, które masz powyżej - jeden ze sposobów, żeby pokazać, co budujemy.",
    businessCta: "Porozmawiajmy o tym",
    stuck: "Masz problem z podpisaniem dokumentu od nas?",
    stuckLink: "Napisz do nas",
    stuckCall: (phone) =>
      `albo zadzwoń pod ${phone}, a przeprowadzimy Cię przez to krok po kroku.`,
  },
};

sameShape(signWords.en, signWords.pl, "signWords");
