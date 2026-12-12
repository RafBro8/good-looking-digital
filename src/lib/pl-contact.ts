/**
 * The contact page, the quote form, its messages, the confirmation email and
 * the "page not found" page, in both languages.
 *
 * English lives here too, next to its Polish, so a change to one is made with
 * the other in view. Values the form submits (path, budget, how they heard)
 * stay English: they are what lands in the database and in the owner's inbox,
 * and only the label a visitor reads is translated.
 */
import type { Locale } from "@/lib/i18n";
// Types only: leads.ts reads its messages from here, so a value import back
// would be a cycle. The Record types below already make the compiler insist
// that every budget, path and "heard from" answer has a label.
import type { LeadBudget, LeadHeardFrom, LeadPath } from "@/lib/leads";
import { sameShape } from "@/lib/pl-shape";

/** The contact page around the form. */
export const contactWords = {
  en: {
    metaTitle: "Start a project",
    metaDescription:
      "Tell us what your business needs to do. Websites and marketing for small businesses, custom applications and test automation for companies that outgrew theirs.",
    eyebrow: (base: string) => `${base} - and anywhere with a browser`,
    title: "Tell us what it needs to do.",
    lede: "You will get a plan and a fixed price within one business day, with no obligation. If we are not the right fit, you will hear that early rather than after an invoice.",
    formEyebrow: "Tell us about it",
    formTitle: "Two minutes, and you get a real answer",
    formBody:
      "Everything except your name, email and a description is optional. Budget helps, but leaving it blank has never stopped anyone getting a reply.",
    helpsEyebrow: "What helps",
    helpsTitle: "Five lines is plenty",
    helpsBody:
      "No discovery questionnaire and nothing you have to prepare. Whatever you can tell us in a few lines is enough to work out whether there is a project here.",
    helpsNote:
      "Prefer email? The address above reaches exactly the same place.",
    helpful: [
      "What your business does, and where",
      "What you want to happen that is not happening now",
      "Whether you have an existing site or application",
      "Roughly what you had in mind to spend",
      "When you would like it live",
    ],
  },
  pl: {
    metaTitle: "Zacznij projekt",
    metaDescription:
      "Powiedz nam, co Twoja firma ma robić. Strony internetowe i marketing dla małych firm, aplikacje na zamówienie i testy automatyczne dla firm, którym obecne rozwiązania już nie wystarczają.",
    eyebrow: (base: string) =>
      `${base} - i wszędzie tam, gdzie jest przeglądarka`,
    title: "Powiedz nam, co to ma robić.",
    lede: "W ciągu jednego dnia roboczego dostaniesz plan i stałą cenę, bez zobowiązań. Jeśli do siebie nie pasujemy, usłyszysz to od razu, a nie po fakturze.",
    formEyebrow: "Opowiedz nam o tym",
    formTitle: "Dwie minuty i prawdziwa odpowiedź",
    formBody:
      "Poza imieniem, adresem e-mail i opisem wszystko jest opcjonalne. Budżet pomaga, ale jego brak jeszcze nikogo nie pozbawił odpowiedzi.",
    helpsEyebrow: "Co pomaga",
    helpsTitle: "Pięć zdań w zupełności wystarczy",
    helpsBody:
      "Bez ankiet i bez przygotowań. To, co napiszesz w kilku zdaniach, wystarczy, żeby ocenić, czy możemy Ci pomóc.",
    helpsNote:
      "Wolisz e-mail? Adres powyżej trafia dokładnie w to samo miejsce.",
    helpful: [
      "Czym zajmuje się Twoja firma i gdzie",
      "Co ma się dziać, a dziś się nie dzieje",
      "Czy masz już stronę albo aplikację",
      "Mniej więcej, ile chcesz przeznaczyć",
      "Kiedy chcesz, żeby to działało",
    ],
  },
};

/** Everything a visitor reads on the quote form. */
export const formWords: Record<
  Locale,
  {
    paths: Record<LeadPath, string>;
    budgets: Record<LeadBudget, string>;
    heardFrom: Record<LeadHeardFrom, string>;
    preferNot: string;
    name: string;
    email: string;
    phone: string;
    business: string;
    path: string;
    budget: string;
    heard: string;
    heardOther: string;
    heardOtherPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    required: string;
    optional: string;
    quoteFor: string;
    quoteForBody: string;
    prefill: (service: string) => string;
    send: string;
    sending: string;
    noNewsletter: string;
    privacyLink: string;
    serverError: string;
    networkError: string;
    emailUs: string;
    sentTitle: string;
    sentConfirmed: string;
    sentSaved: string;
    nothingArrived: string;
    wantInWriting: string;
    emailWord: string;
    /** What follows the address: Polish needs a comma before "a". */
    afterEmail: string;
    samePlace: string;
  }
> = {
  en: {
    paths: {
      grow: "A website and getting found",
      platform: "An application, portal or testing",
      "not sure": "Not sure yet",
    },
    budgets: {
      "Not sure yet": "Not sure yet",
      "Under $2,000": "Under $2,000",
      "$2,000 - $5,000": "$2,000 - $5,000",
      "$5,000 - $15,000": "$5,000 - $15,000",
      "$15,000+": "$15,000+",
    },
    heardFrom: {
      Google: "Google",
      Facebook: "Facebook",
      "Someone recommended me": "Someone recommended me",
      "Scanned a QR code": "Scanned a QR code",
      Other: "Other",
    },
    preferNot: "Prefer not to say",
    name: "Your name",
    email: "Email",
    phone: "Phone",
    business: "Business name",
    path: "What do you need?",
    budget: "Budget in mind",
    heard: "How did you hear about us?",
    heardOther: "Where did you find us?",
    heardOtherPlaceholder: "A neighbour, a sign, somewhere else",
    message: "About the project",
    messagePlaceholder:
      "What you do, what you want to happen that is not happening now, and roughly when you would like it live.",
    required: "required",
    optional: "optional",
    quoteFor: "Quote for",
    quoteForBody:
      "Add a few lines below and you will have a fixed price within one business day.",
    prefill: (service) => `I would like a quote for: ${service}.\n\n`,
    send: "Send it →",
    sending: "Sending…",
    noNewsletter: "No newsletter, no CRM sequence. Just a reply. See",
    privacyLink: "what we do with it",
    serverError: "Something went wrong at our end.",
    networkError: "We could not reach the server. Your connection, or ours.",
    emailUs: "You can always email",
    sentTitle: "That reached us.",
    sentConfirmed:
      "A confirmation is on its way to your inbox. You will get a real reply from a person, usually within one business day.",
    sentSaved:
      "Your message is saved and we have it. You will get a real reply from a person, usually within one business day.",
    nothingArrived: "Nothing arrived?",
    wantInWriting: "Want it in writing at your end too?",
    emailWord: "Email",
    afterEmail: " ",
    samePlace: "and it comes straight to the same place.",
  },
  pl: {
    paths: {
      grow: "Strona internetowa i widoczność w sieci",
      platform: "Aplikacja, portal albo testy",
      "not sure": "Jeszcze nie wiem",
    },
    budgets: {
      "Not sure yet": "Jeszcze nie wiem",
      "Under $2,000": "Poniżej 2000 USD",
      "$2,000 - $5,000": "2000 - 5000 USD",
      "$5,000 - $15,000": "5000 - 15 000 USD",
      "$15,000+": "Powyżej 15 000 USD",
    },
    heardFrom: {
      Google: "Google",
      Facebook: "Facebook",
      "Someone recommended me": "Z polecenia",
      "Scanned a QR code": "Z kodu QR",
      Other: "Inaczej",
    },
    preferNot: "Wolę nie mówić",
    name: "Imię i nazwisko",
    email: "E-mail",
    phone: "Telefon",
    business: "Nazwa firmy",
    path: "Czego potrzebujesz?",
    budget: "Planowany budżet",
    heard: "Skąd o nas wiesz?",
    heardOther: "Skąd dokładnie?",
    heardOtherPlaceholder: "Od sąsiada, z tablicy, z innego miejsca",
    message: "O projekcie",
    messagePlaceholder:
      "Czym się zajmujesz, co ma się dziać, a dziś się nie dzieje, i mniej więcej kiedy chcesz, żeby to działało.",
    required: "wymagane",
    optional: "opcjonalne",
    quoteFor: "Wycena",
    quoteForBody:
      "Dopisz kilka zdań poniżej, a w ciągu jednego dnia roboczego dostaniesz stałą cenę.",
    prefill: (service) => `Proszę o wycenę: ${service}.\n\n`,
    send: "Wyślij →",
    sending: "Wysyłanie…",
    noNewsletter:
      "Bez newslettera i bez automatycznych maili. Tylko odpowiedź. Zobacz,",
    privacyLink: "co robimy z tymi danymi",
    serverError: "Coś poszło nie tak po naszej stronie.",
    networkError:
      "Nie udało się połączyć z serwerem. Winne jest Twoje połączenie albo nasze.",
    emailUs: "Zawsze możesz napisać na",
    sentTitle: "Dotarło do nas.",
    sentConfirmed:
      "Potwierdzenie jest już w drodze do Twojej skrzynki. Odpowie Ci prawdziwy człowiek, zwykle w ciągu jednego dnia roboczego.",
    sentSaved:
      "Twoja wiadomość jest bezpiecznie zapisana. Odpowie Ci prawdziwy człowiek, zwykle w ciągu jednego dnia roboczego.",
    nothingArrived: "Nic nie przyszło?",
    wantInWriting: "Chcesz mieć to też na piśmie u siebie?",
    emailWord: "Napisz na",
    afterEmail: ", ",
    samePlace: "a wiadomość trafi prosto w to samo miejsce.",
  },
};

/**
 * Validation and server messages. The same words are used by the form and
 * by the route, so what the browser says and what the server says agree.
 */
export const leadMessages = {
  en: {
    nameMissing: "Please tell us your name.",
    nameLong: "That name is too long.",
    emailMissing: "We need an email address to reply to.",
    emailBad: "That does not look like an email address.",
    phoneLong: "That phone number is too long.",
    businessLong: "That business name is too long.",
    messageMissing: "Tell us a little about the project.",
    messageShort: "A sentence or two would help - what needs doing?",
    messageLong: "That is longer than we can accept. Trim it a little.",
    pickOne: "Pick one of the options.",
    keepShort: "Keep that one short.",
    unreadable: "That request could not be read.",
    notSaved:
      "We could not save your message just now. Please email us directly and it will reach us.",
    tooMany:
      "That is a few messages in a short time. Give it an hour, or email us directly.",
  },
  pl: {
    nameMissing: "Podaj, proszę, swoje imię.",
    nameLong: "To imię jest za długie.",
    emailMissing: "Potrzebujemy adresu e-mail, żeby odpowiedzieć.",
    emailBad: "To nie wygląda na adres e-mail.",
    phoneLong: "Ten numer telefonu jest za długi.",
    businessLong: "Ta nazwa firmy jest za długa.",
    messageMissing: "Napisz nam choć trochę o projekcie.",
    messageShort: "Zdanie lub dwa bardzo by pomogły - co trzeba zrobić?",
    messageLong: "To więcej, niż możemy przyjąć. Skróć to trochę.",
    pickOne: "Wybierz jedną z opcji.",
    keepShort: "Tu wystarczy krótko.",
    unreadable: "Nie udało się odczytać tego zgłoszenia.",
    notSaved:
      "Nie udało się teraz zapisać Twojej wiadomości. Napisz do nas bezpośrednio, a na pewno dotrze.",
    tooMany:
      "To kilka wiadomości w krótkim czasie. Spróbuj za godzinę albo napisz do nas bezpośrednio.",
  },
};

/** The email to the person who enquired. */
export const confirmationWords = {
  en: {
    subject: "We got your message - Good Looking Digital",
    hi: (first: string | null) => (first ? `Hi ${first},` : "Hi there,"),
    lines: [
      "Thanks for getting in touch - your message reached us and it is not sitting in a queue somewhere.",
      "You will get a real reply from a person, usually within one business day. If it is urgent, just reply to this email and it comes straight back to us.",
    ],
  },
  pl: {
    subject: "Dostaliśmy Twoją wiadomość - Good Looking Digital",
    // No name in Polish: a greeting takes the vocative ("Cześć, Marku"), and
    // a form only gives the nominative. A plain greeting beats a wrong case.
    hi: () => "Dzień dobry,",
    lines: [
      "Dziękujemy za wiadomość - dotarła do nas i nie czeka w żadnej kolejce.",
      "Odpowie Ci prawdziwy człowiek, zwykle w ciągu jednego dnia roboczego. Jeśli sprawa jest pilna, po prostu odpowiedz na tego maila, a trafi prosto do nas.",
    ],
  },
};

/** The page shown for an address that does not exist. */
export const notFoundWords = {
  en: {
    eyebrow: "404",
    title: "This page is not here.",
    body: "The address may be mistyped, or the page may have moved. Everything else is still where it was.",
    home: "Go to the home page →",
    work: "See the work",
    contact: "Get in touch",
  },
  pl: {
    eyebrow: "404",
    title: "Tej strony tu nie ma.",
    body: "Adres może mieć literówkę albo strona została przeniesiona. Cała reszta jest tam, gdzie była.",
    home: "Przejdź na stronę główną →",
    work: "Zobacz realizacje",
    contact: "Napisz do nas",
  },
};

// Build-time: every Polish text has the same keys and list lengths as the
// English.
sameShape(contactWords.en, contactWords.pl, "contactWords");
sameShape(leadMessages.en, leadMessages.pl, "leadMessages");
sameShape(confirmationWords.en, confirmationWords.pl, "confirmationWords");
sameShape(notFoundWords.en, notFoundWords.pl, "notFoundWords");
