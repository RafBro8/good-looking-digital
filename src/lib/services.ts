import { paths, serviceAnchor, type PathId } from "@/lib/site";

/**
 * One page per service.
 *
 * These exist because the footer used to point at a single row in a price
 * table, and every link therefore felt like the same destination - it was,
 * because "Branding" was one line in a table rather than a thing you could
 * read about. A service now has somewhere to go.
 *
 * They also carry the weight the town pages cannot. A town page's job is
 * proximity, not explanation: it says who we are and that we are nearby, then
 * links here for the substance. If a town page explained the service itself,
 * the same explanation would exist on every town URL, which is precisely the
 * doorway-page pattern Google penalises site-wide. Keeping the explanation in
 * exactly one place is what makes the local pages safe to build.
 *
 * Length is deliberately not uniform. Grow services are found by search and
 * read by someone deciding whether to call, so they answer objections at
 * length. Platform services are found by referral and read by someone checking
 * for a match, so they stay short - padding loses that reader rather than
 * convincing them.
 */

export interface ServiceSection {
  title: string;
  body: string;
}

export interface ServiceDetail {
  /** URL segment under /services. */
  slug: string;
  path: PathId;
  /**
   * The exact `name` of every matching row in paths[].services.
   *
   * The quote link is built from these, so the form opens already naming the
   * service, and a name that matches no row fails loudly at build time.
   *
   * Usually one entry. It is a list because a page can legitimately cover two
   * rows - one job can be sold as two line items -
   * and splitting it into two near-identical pages would be worse for both a
   * reader and a search engine than covering it once properly.
   */
  sourceNames: string[];

  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lede: string;
  /** The substance: what the money actually buys. */
  included: ServiceSection[];
  /**
   * The moments this service is for, as a list. Only where the reader has to
   * recognise their own situation before the rest means anything to them.
   */
  uses?: string[];
  /**
   * What happens, in order. Mostly Grow services - Platform work usually
   * varies too much, except where the steps are the same every time.
   */
  process?: ServiceSection[];
  /** A free tool that does part of the job, for the reader who wants to look first. */
  selfServe?: { title: string; body: string; href: string; linkText: string };
  /**
   * Another service the reader is likely to need alongside this one. Named by
   * slug, and checked below, so a typo fails the build rather than linking to
   * a 404.
   */
  related?: { title: string; body: string; slug: string; linkText: string };
  /** Said plainly, because saying what you do not do reads as confidence. */
  notIncluded?: string[];
  faqs?: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
}

/**
 * The service a quote link for this page names: its first row in paths[].
 *
 * Throws rather than falling back. A missing match means the service list and
 * the path page have drifted apart, and a failed build beats a page whose
 * quote link names something that is not on offer.
 */
export function serviceQuoteName(service: ServiceDetail): string {
  const path = paths.find((p) => p.id === service.path);
  for (const name of service.sourceNames) {
    if (!path?.services.some((s) => s.name === name)) {
      throw new Error(
        `services.ts: "${name}" does not match any row in paths[${service.path}]. ` +
          `The service list and the path page have drifted apart.`,
      );
    }
  }
  const row = path?.services.find((s) => s.name === service.sourceNames[0]);
  return row?.includedWith ?? service.sourceNames[0];
}

/** True when this service comes as part of another rather than on its own. */
export function serviceIsIncluded(service: ServiceDetail): boolean {
  return serviceQuoteName(service) !== service.sourceNames[0];
}

/**
 * The row on /grow or /platform this service expands on. Where a page covers
 * two rows they sit next to each other in the list, so the first is close
 * enough to land the reader in the right place.
 */
export function serviceRowHref(service: ServiceDetail): string {
  return `/${service.path}#${serviceAnchor(service.sourceNames[0])}`;
}

export function serviceBySlug(slug: string): ServiceDetail | undefined {
  return services.find((s) => s.slug === slug);
}

/**
 * The service page covering a given row in paths[], if there is one.
 *
 * Two rows deliberately have none: Platform assessment is a way of starting an
 * engagement rather than a service, and lives on /platform; Ongoing engineering
 * is a retainer. So this returns undefined rather than throwing, and callers
 * fall back to the row itself.
 */
export function serviceForRow(
  path: PathId,
  rowName: string,
): ServiceDetail | undefined {
  return services.find(
    (s) => s.path === path && s.sourceNames.includes(rowName),
  );
}

/**
 * Where a service row should send someone.
 *
 * The page where one exists, and the row itself where one does not. Used by
 * the footer and by the rows on /grow and /platform, so both always agree
 * about a service's destination and neither can be updated without the other.
 */
export function serviceHrefForRow(path: PathId, rowName: string): string {
  const service = serviceForRow(path, rowName);
  return service
    ? `/services/${service.slug}`
    : `/${path}#${serviceAnchor(rowName)}`;
}

export const services: ServiceDetail[] = [
  {
    slug: "website-design",
    path: "grow",
    sourceNames: ["Website design and build"],
    metaTitle: "Website design and build",
    metaDescription:
      "Custom website design and build for small businesses in Mokena and across Chicagoland. Designed from scratch, fast on a phone, tested automatically, and yours to own.",
    eyebrow: "Websites",
    title: "Website design and build",
    lede: "Designed and built from scratch for your business, not adapted from a template three of your competitors are also using. It loads fast, works properly on a phone, and is built so the people who need you can find you and call you.",
    included: [
      {
        title: "Designed for your business, not chosen from a menu",
        body: "No page builder, no marketplace theme, no layout you will later recognise on someone else's site. The design starts from what you do, who you want calling you, and what a customer needs to see before they trust you with a job.",
      },
      {
        title: "Written so it sounds like you",
        body: "Most small business websites fail on the words rather than the design. Yours get written from a conversation about the work - your prices, your service area, your way of explaining what you do. You approve every line before it goes anywhere near the internet.",
      },
      {
        title: "Fast on a phone, on a bad connection",
        body: "Most of your customers will find you on a phone, often standing in a driveway with two bars of signal. Every page is built to load in under a second and to be usable one-handed. That is a measured target rather than a hope, and it is one of the things we test.",
      },
      {
        title: "Built to be found nearby",
        body: "Pages are structured so search engines can actually read them, with the titles, descriptions and local signals that belong there. Paired with a Google Business Profile, that is what puts you in front of someone searching for what you do in your town.",
      },
      {
        title: "Tested, so it keeps working",
        body: "Automated tests run over the parts that bring you work - the contact form, the phone links, the pages people land on - every time anything changes. A broken form gets caught by us rather than reported by a customer who gave up and called somebody else.",
      },
      {
        title: "Yours from the first day",
        body: "You own the site, the domain and the content. Hosting and care are a separate monthly plan you can cancel whenever you like, and leaving means pointing your domain somewhere else rather than negotiating a release.",
      },
    ],
    process: [
      {
        title: "A twenty-minute call",
        body: "What you do, who you want calling you, and what you already have. If this is not a fit you hear it on that call, not after an invoice.",
      },
      {
        title: "Design first, in your browser",
        body: "You see real pages at a real address before the final build starts. Changes at this stage cost nothing, which is exactly why the design comes first.",
      },
      {
        title: "Build and test",
        body: "The site gets built, then the automated tests get written over the flows that matter. You get a link and are actively encouraged to try to break it.",
      },
      {
        title: "Launch",
        // "Emails you" rather than "reaches you": the lead capture page sells
        // the text alert, and a vague verb here made the two read as the same
        // promise at two prices.
        body: "Live on your domain, submitted to Google, and wired so an enquiry emails you within seconds of someone sending it.",
      },
    ],
    notIncluded: [
      "Advertising spend - we build the pages ads point at, but campaigns are not managed here",
      "Domain registration, stock photography and third-party subscriptions, which you pay directly and which are never quietly marked up",
      "Work that would genuinely be better served by a large agency, which gets said out loud rather than taken on",
    ],
    faqs: [
      {
        q: "How long does it take?",
        a: "A straightforward business site is typically two to four weeks from the first call, and most of that is waiting on photos and copy rather than on build time.",
      },
      {
        q: "What do you actually need from me?",
        a: "Photos of your work, your prices, and half an hour on the phone. That is genuinely the bottleneck on most projects - the building is rarely the part that holds things up.",
      },
      {
        q: "What if I already have a website?",
        a: "Then we start by working out whether it needs replacing or fixing. Sometimes the honest answer is that the site is fine and the real problem is that nobody can find it, which is a cheaper thing to solve and we will say so.",
      },
      {
        q: "Can I edit my own text?",
        a: "Yes, and you will never be charged monthly for the privilege. For bigger changes, send them over and they are usually done the same week.",
      },
      {
        q: "Do I own it?",
        a: "Yes. You own the site, the domain and the content. If you ever leave, it goes with you - no hostage situation and no export fee.",
      },
    ],
    related: {
      title: "Moving from another site or platform?",
      body: "Customer lists, products and bookings rarely move over cleanly. We check your data before it moves and clean what needs cleaning, so the duplicates and broken emails stay behind.",
      slug: "data-health-check",
      linkText: "See the data health check →",
    },
    ctaTitle: "Start with a twenty-minute call.",
    ctaBody:
      "Tell us what you do and who you want calling you. You get a plan and a price in writing, not a brochure.",
  },

  {
    slug: "logo-design",
    path: "grow",
    sourceNames: ["Logo and brand identity"],
    metaTitle: "Logo and brand identity",
    metaDescription:
      "Logo design, colour palette and type for small businesses in Mokena and across Chicagoland. Drawn to work on a van door, a yard sign and a profile picture. Included with a website build.",
    eyebrow: "Branding",
    title: "Logo and brand identity",
    lede: "A mark that still reads at the size of a profile picture and still looks right three feet wide on the side of a van. Plus the colours and type that go with it, so everything carrying your name looks like it came from the same business.",
    included: [
      {
        title: "A mark that survives every size",
        body: "The test is not how it looks on a designer's screen. It is whether it still reads on a yard sign from across the street, on a van door at forty miles an hour, and shrunk into a circle on a Facebook profile. Those are three different problems, and the logo gets drawn to survive all of them.",
      },
      {
        title: "Colours and type, not just a logo",
        body: "A logo on its own is not an identity. You get a small palette and a pair of typefaces chosen to sit with it, so an invoice, a sign and a website look like one business rather than three that happen to share a name.",
      },
      {
        title: "Legible in one colour",
        body: "Some places give you exactly one colour - a stamp, an embroidered shirt, a vinyl cut, a newspaper ad. A logo that falls apart in black and white was never finished, so yours gets checked that way before anyone signs it off.",
      },
      {
        title: "Every file you will actually be asked for",
        body: "Vector files for anything printed, so a sign shop can scale it as far as it likes without it going soft at the edges. Flat one-colour versions. Correctly sized images for social profiles. Handed over in a labelled folder so you are never guessing which one to send.",
      },
      {
        title: "Yours outright",
        body: "You own the artwork and the source files. No licence, no annual fee, and no asking permission before you put it on something.",
      },
    ],
    process: [
      {
        title: "What you actually do",
        body: "Twenty minutes on the phone about the work, the customers and who else is competing for them. Most of the useful material comes from how you describe the jobs you like, not from a mood board.",
      },
      {
        title: "Two or three directions",
        body: "Options that genuinely differ from each other, rather than one real idea flanked by two weak ones put there to make it look better.",
      },
      {
        title: "Refine the one you pick",
        body: "Spacing, weight, how it behaves small, how it behaves in a single colour. This is where a rough idea becomes something you can hand to a sign shop.",
      },
      {
        title: "Handover",
        body: "The full set of files, labelled, with a short note on which version to send where.",
      },
    ],
    notIncluded: [
      "Trademark searches and registration - nothing gets knowingly copied, but clearing a name legally is a trademark attorney's job rather than ours",
      "Printing of any kind - artwork is supplied print-ready and you take it to whichever printer or sign shop you prefer",
      "Rebranding a business that already has signage, vehicles and stationery out in the field, which is a considerably bigger job than this",
    ],
    faqs: [
      {
        q: "Is branding really included?",
        a: "Yes. A new website carrying a logo that does not match it is half a job, so branding comes with a website build rather than being sold alongside it. Your website quote covers both.",
      },
      {
        q: "What if I already have a logo?",
        a: "Then we use it. The work becomes making sure it is properly set up - the file formats you will be asked for, a palette and type that sit with it, and a one-colour version if you do not already have one. That is usually faster and cheaper than starting again, and we will say so rather than talk you into a redesign.",
      },
      {
        q: "How many options do I get?",
        a: "Two or three real directions, then proper refinement on the one you choose. Not fifty thumbnails - that makes a decision harder, not easier.",
      },
      {
        q: "Can it go on a vehicle or a large sign?",
        a: "Yes, and that is specifically what the vector files are for - a wrap installer or sign shop will ask for exactly those. Worth mentioning a vehicle wrap up front though, because it changes how wide the mark wants to be drawn.",
      },
      {
        q: "Do I own it?",
        a: "Yes, outright, including the source files. No licence and no annual fee.",
      },
    ],
    ctaTitle: "Let us see what you do.",
    ctaBody:
      "Tell us about the work and the customers you want more of. You get real options and a price in writing, not a mood board.",
  },

  {
    slug: "lead-capture",
    path: "grow",
    sourceNames: ["Lead capture & follow-up"],
    metaTitle: "Lead capture and follow-up",
    metaDescription:
      // "the text alert" again as of 16 October 2026. It was softened to "the
      // alert" on 12 October because the sentence ends "running on this site
      // today" and the A2P campaign was not approved yet, so it was not true.
      // The campaign is approved, the Messaging Service is wired up, and a
      // real enquiry through this form produced a real text. Every word of it
      // is true now.
      "The database behind your contact form, the text alert that reaches you in seconds, the confirmation your customer gets, and a reminder if nobody called back. Running on this site today.",
    eyebrow: "Lead capture",
    title: "Lead capture and follow-up",
    lede: "The most expensive enquiry is the one that arrived and nobody answered. The advertising was already paid for and the customer was already interested - then it landed in a spam folder, or got read on a phone between jobs and forgotten. This is everything that happens after someone decides to contact you.",
    included: [
      {
        /**
         * First on purpose, and it is the only bullet here that describes what
         * the reader already owns. The website build includes a working,
         * tested, emailing contact form, and this page used to open by
         * promising exactly that - which read as being charged twice for one
         * thing. Naming the boundary out loud is what makes the five bullets
         * below land as additions.
         */
        title: "Starts from the form you already have",
        body: "The website build includes a contact form that works, is tested, and emails you. None of this replaces that. What follows is the machinery behind it: where an enquiry is kept, how fast you hear about it, what your customer is told, and what happens if nobody calls back.",
      },
      {
        title: "Stored, not just emailed",
        body: "Email is where enquiries go to die - a spam filter, a full mailbox, a bad moment. Every enquiry is written to a database first, so the email failing to arrive stops being a way to lose work.",
      },
      {
        title: "A text, not just an email",
        body: "The website emails you. This also sends a text the moment the form is sent, carrying what you need in order to call the person back. Not a daily digest, and not a dashboard you have to remember to open.",
      },
      {
        title: "Your customer hears back immediately",
        body: "An automatic confirmation goes out, so nobody is left wondering whether the form worked. Silence after sending a form is exactly why people contact three businesses instead of one.",
      },
      {
        title: "A reminder if nobody called back",
        body: "When an enquiry sits unanswered past a threshold you choose, you get chased about it - once, inside working hours, never overnight. One nudge, because a reminder arriving every hour gets muted, and a muted reminder protects nothing.",
      },
      {
        title: "You can tell where they came from",
        body: "An enquiry from a yard sign, a Google listing and a Facebook post look different in the record, so you can find out which of them is actually worth the money.",
      },
    ],
    process: [
      {
        title: "Work out what you need to know",
        body: "Which questions genuinely help you quote the job, and which ones simply cost you enquiries. Usually fewer than people expect.",
      },
      {
        title: "Build and wire it up",
        body: "The form, the storage, the notification and the confirmation, connected and tested end to end rather than assumed to work.",
      },
      {
        title: "Set the follow-up rules",
        body: "How long an enquiry may sit before you get chased, and the hours a reminder is allowed to arrive.",
      },
      {
        title: "Tune it on real enquiries",
        body: "Real ones behave differently from test ones. The thresholds are worth adjusting once traffic is genuine rather than guessed up front.",
      },
    ],
    notIncluded: [
      "Advertising - this does not make enquiries appear, it makes sure none of the ones you get go missing",
      "Replacing a CRM you already run - connecting to one is automation work and gets quoted separately",
      "Answering the enquiries, which remains the part only you can do",
    ],
    faqs: [
      {
        q: "Is this the same thing as advertising?",
        a: "No, and the difference is worth being clear about. Advertising is how somebody finds out you exist. This is what happens after they have already decided to contact you. We do not make enquiries appear - we make sure none of them are lost.",
      },
      {
        q: "Does this actually run anywhere, or is it a promise?",
        a: "It runs on this site. The form you would use to contact us is the same one, with the same storage, the same notification and the same follow-up reminder behind it. The lead path here is covered by automated tests, which is how we know it still works rather than assuming it does.",
      },
      {
        q: "What if I miss the notification anyway?",
        a: "That is precisely what the reminder exists for. If an enquiry has been sitting unanswered past your threshold, you hear about it - once, inside the hours you set. It is meant to say this was missed, not you are busy.",
      },
      {
        q: "Where does my customer's information go?",
        a: "Into a database only you have access to, and nowhere else. Not sold, not used for advertising, not shared. Whatever gets built for you comes with a privacy notice describing accurately what actually happens to it, rather than boilerplate copied from somewhere else.",
      },
      {
        q: "Can I tell which sign or page produced a call?",
        a: "Yes. Where an enquiry came from is recorded alongside it, so a QR code on a yard sign and a link in a Google listing are distinguishable afterwards. That is how you work out which one is worth continuing with.",
      },
    ],
    ctaTitle: "Stop losing the ones you already paid for.",
    ctaBody:
      "Tell us how enquiries reach you now, and where you think they go missing. You get a plan and a price in writing.",
  },

  {
    slug: "google-business-profile",
    path: "grow",
    sourceNames: ["Business listings setup"],
    metaTitle:
      "Business listings setup: Google, Facebook, Instagram, Yelp, Nextdoor",
    metaDescription:
      "Google Business Profile, Facebook, Instagram, Yelp and Nextdoor set up for small businesses in Mokena and across Chicagoland. In your name, verified, matching your website. The full set or just the ones you need.",
    eyebrow: "Business listings",
    title: "Get found everywhere",
    lede: "Google, Facebook, Instagram, Yelp and Nextdoor, set up in your name and matching your website, so wherever somebody nearby looks you up, they find a real business with the right number. Take the full set, or just the ones you are missing.",
    included: [
      {
        title: "Five places, one consistent business",
        body: "Google Business Profile, a Facebook business page, Instagram, Yelp and Nextdoor. Each one carries the same name, phone, hours, service area and description as your website, so customers and search engines see one business rather than five slightly different ones.",
      },
      {
        title: "The full set, or only the ones you need",
        body: "Already on Google and Facebook? We set up the rest. Only want Nextdoor, or only Yelp? That works too. The package is the easiest way to be everywhere at once, but every platform can be set up on its own.",
      },
      {
        title: "The Google listing, set up properly",
        body: "Categories, service area, hours, description, services and photos. Google is the one that gets you called, and most of its value sits in the category and the service area, which are also the two things most often set wrong.",
      },
      {
        title: "Verified, which is the part people abandon",
        body: "A listing that is not verified barely shows up, and each platform chooses how to verify rather than letting you pick. We start it early and see it through, which is the step most people start and never finish.",
      },
      {
        title: "Photos that do actual work",
        body: "Listings with real photographs get contacted more than listings without. We can tell you which photographs are worth taking and roughly where to stand, which is usually less work than people expect.",
      },
      {
        title: "In your name, with your own passwords",
        body: "Every page is created under your account, and your passwords stay yours. Where a platform lets an owner add a manager, we work through that; where it does not, we set it up with you, so your login never leaves your hands. If we stop working together you keep the pages, the reviews and the history.",
      },
    ],
    process: [
      {
        title: "Gather the details",
        body: "Hours, service area, the categories that match what you actually do, which platforms you already have, and a short list of photographs worth taking.",
      },
      {
        title: "Create and verify",
        body: "The pages go up and verification starts. You need to be reachable for this, because each platform confirms it is really you by postcard, phone call or a short video. It is the slow part, so it starts first.",
      },
      {
        title: "Fill them in properly",
        body: "Description, services, photos and the questions people ask, written the same way everywhere. An empty verified page is only marginally better than none.",
      },
      {
        title: "Hand over",
        body: "Access confirmed as yours on every platform, plus a one-page note explaining how to post on each one and what is worth posting.",
      },
    ],
    notIncluded: [
      "Posting, content creation or managing the pages afterwards. This is setup only, so there is no ongoing fee and no upkeep to expect from us",
      "Running ads on Google, Facebook, Yelp or anywhere else, including the ad packages Yelp tends to call new businesses about",
      "Replying to, removing or disputing reviews, which is between you and the platform",
    ],
    faqs: [
      {
        q: "Can I get just one platform set up?",
        a: "Yes. The package covers all five, but any of them can be set up on its own. If you already have Google and Facebook, we set up the rest; if you only want Yelp or Nextdoor, we do just that. Tell us what you have and the quote matches it.",
      },
      {
        q: "Will you post for me afterwards?",
        a: "No. This is setup only. Your pages are ready to use, and the handover note shows how to post on each one, but we do not run your accounts, so there is nothing ongoing to pay for.",
      },
      {
        q: "Who owns the pages?",
        a: "You do, always, and they are created in your name from the start. You keep your own passwords, and Good Looking Digital only ever has the access the work needs. If we stop working together you keep the pages, the reviews and the history.",
      },
      {
        q: "How long does verification take?",
        a: "Usually a few days, occasionally a couple of weeks, and it varies by platform. Each one picks its own method, a postcard, a phone call or a short video, and you need to be there for it. That is why it starts at the beginning rather than the end.",
      },
      {
        q: "What if someone already set up a listing for me?",
        a: "Then it gets claimed back into your name rather than a second one being created. Duplicate listings work against you, because the platform splits the signals between them and neither does as well as one would.",
      },
      {
        q: "Will this get me to the top of Google?",
        a: "Nobody can promise that, and anybody who does is guessing. A properly set up profile makes you eligible to appear when somebody nearby searches for what you do. Eligible is not the same as first, and the distance between them is mostly reviews and time.",
      },
    ],
    ctaTitle: "Be there wherever they look.",
    ctaBody:
      "Tell us which platforms you already have and the towns you cover. You get a fixed quote for the full set or just the ones you are missing.",
  },

  {
    slug: "qr-signage",
    path: "grow",
    sourceNames: ["QR codes and landing pages"],
    metaTitle: "QR codes for signs and vehicles",
    metaDescription:
      "A QR code on your own domain, the short tracked link behind it, and the page it opens. Supplied as vector so it scales to any sign. You print it wherever you like.",
    eyebrow: "QR marketing",
    title: "QR codes that keep working",
    lede: "Most yard signs end at a phone number nobody dials. A QR code turns the person standing on the pavement into an enquiry before they have walked away - but only if it points somewhere worth landing, and only if nobody else can switch it off. Offered on sites we built or host, because the tracked link has to live on your own domain.",
    included: [
      {
        title: "The code as a vector file",
        body: "Supplied as SVG, so it scales from a business card to a van door without softening at the edges. A PNG off a free generator is a fixed grid of pixels, and blown up to sign size the edges blur into each other - which is exactly what stops a camera reading it.",
      },
      {
        title: "It points at your domain, not somebody else's",
        body: "Free QR sites usually route through their own redirect. When that service expires, starts charging or simply shuts down, every sign you printed dies with it. Yours points at your own address, so nobody else is holding the other end.",
      },
      {
        title: "A short link, which is why it scans from further",
        body: "The more characters a code carries, the more squares it needs, and the smaller each square becomes at the same printed size. A short path scans from roughly twice the distance of the same code carrying tracking parameters - so the tracking lives in the link itself rather than trailing off the end of it.",
      },
      {
        title: "You can tell which sign produced which call",
        body: "Each code gets its own short path, so a sign on one road and a flyer left at the hardware store are distinguishable afterwards. That is how you find out which one is worth repeating.",
      },
      {
        title: "A page built for one thing",
        body: "The code opens a page about the offer on the sign, not your homepage. Somebody who scanned a sign about gutter cleaning should land on gutter cleaning rather than a menu of everything you do.",
      },
      {
        title: "The numbers your printer will ask for",
        body: "The minimum printed width for the distance you want it read from, how much clear space it needs around it, and why a logo must not go through the middle. Hand it to whoever makes the sign.",
      },
    ],
    process: [
      {
        title: "Pick the one offer",
        body: "A code opening a menu converts badly. Decide the single thing the sign is about before anything else happens.",
      },
      {
        title: "Build the page and the short link",
        body: "A single-purpose page, fast on a phone held one-handed at the kerbside, behind a short path that records where the scan came from.",
      },
      {
        title: "Generate and check the code",
        body: "Vector output, error correction chosen for outdoors, clear space enforced. Then printed at several sizes and actually scanned from a distance, because the arithmetic is a guide and a real phone is the test.",
      },
      {
        title: "You take it from there",
        body: "The file and the numbers are yours. Your sign shop lays it out, or you drop it into a sticker order yourself.",
      },
    ],
    notIncluded: [
      "Sign artwork and layout - you get the code and the measurements, and your sign shop does the design, which they do every day and usually include with a print order",
      "Printing, the physical signs, putting them out, and any permit your town wants before you do",
      "The form, storage, notifications and follow-up behind the page, which is lead capture and is priced separately",
    ],
    faqs: [
      {
        q: "Why pay for this when QR generators are free?",
        a: "Because the code is the easy part and it is not what you are buying. A free generator gives you a pixel image pointing through somebody else's redirect, with no way to tell which sign produced which call. You are paying for a link on your own domain that cannot be switched off, a page worth landing on, and knowing which sign worked.",
      },
      {
        q: "Do you design the sign itself?",
        a: "No. You get the code as a scalable file plus the measurements it needs, and your sign shop does the layout - it is what they do all day, and most of them include it with the print order. It keeps you free to shop on price and means nobody is marking printing up.",
      },
      {
        q: "How big does the code need to be?",
        a: "Roughly a tenth of the distance you want it read from, so a code read from ten feet away wants to be around a foot across. Which is worth knowing before you order: a code on a yard sign works for somebody walking past it, and will never work for somebody driving past it.",
      },
      {
        q: "Can I change where it points after it is printed?",
        a: "Yes, and that is the point of it living on your domain. The printed sign never has to change - what it opens can, as often as you like, including pointing it somewhere seasonal and then back again.",
      },
      {
        q: "Does this work if my website is on Wix or Squarespace?",
        a: "Usually not, and it is better to say so now. The short tracked link has to be added to your own site, which needs a level of control those builders do not give you. This works best on a site we built or host.",
      },
    ],
    ctaTitle: "Give the sign somewhere worth going.",
    ctaBody:
      "Tell us the offer and how far away you want it read from. You get the code, the link behind it, and the page it opens.",
  },

  {
    slug: "hosting-and-care",
    path: "grow",
    sourceNames: ["Hosting and care"],
    metaTitle: "Hosting and care plans",
    metaDescription:
      "Hosting, monitoring, security updates and small changes for small business websites. Three monthly plans, month to month, and the same person who built it answers.",
    eyebrow: "Care",
    title: "Hosting and care plans",
    lede: "A website is not furniture. The things around it keep moving - browsers, certificates, the software underneath, the businesses you connect to - and a site nobody maintains stops working quietly rather than loudly. This is what keeps it working, and who answers when it does not.",
    included: [
      {
        title: "Hosting that is genuinely fast",
        body: "Served from the edge, close to whoever is asking for it, with a certificate that renews itself. Not a cheap shared server three states away with four hundred other sites on it.",
      },
      {
        title: "Instant rollback",
        body: "If an update breaks something, the previous version is back live in under a minute. That is a property of how the site is deployed rather than a promise to work quickly under pressure.",
      },
      {
        title: "Watched from outside",
        body: "Checked every few minutes from somewhere that is not us, because a site reporting on its own health is a night watchman asleep at the desk. If it stops answering, we find out before you do.",
      },
      {
        title: "Security and dependency updates",
        body: "The software a site sits on gets patched. Left alone for a year, it becomes the easiest way in - and the overwhelming majority of small business sites that get defaced were simply out of date.",
      },
      {
        title: "Small changes included",
        body: "Text, prices, photos, opening hours, a new team member. Send them over rather than working out how to do it yourself at nine in the evening.",
      },
      {
        title: "A person who answers",
        body: "The same person who built it. Not a ticket queue, and not somebody junior reading from a runbook written by whoever left last.",
      },
    ],
    notIncluded: [
      "Advertising and campaign management of any kind",
      "Substantial new features or a redesign, which are quoted as projects rather than absorbed into a monthly plan",
      "Third-party subscriptions you hold directly, such as a domain, a booking tool or stock photography",
    ],
    faqs: [
      {
        q: "What are the tiers?",
        a: "Three, and what each includes is on the pricing page; the monthly price comes fixed with your quote. The short version: Essential keeps the site up and current, Growth keeps it changing as the business does, and Care+ is for a site or application doing real work every day.",
      },
      {
        q: "Do I have to take a care plan?",
        a: "No. The site is yours and you can host it yourself or with anyone else. What you give up is the monitoring, the updates and the person who answers, which is a perfectly reasonable trade right up until the morning something breaks.",
      },
      {
        q: "Can I cancel?",
        a: "Yes, month to month, and you keep the site. Leaving means pointing your domain somewhere else rather than negotiating a release with anybody.",
      },
      {
        q: "What happens if the site goes down at two in the morning?",
        a: "Monitoring notices and an alert fires. Whether it is fixed at two in the morning depends on what broke and which plan you are on. This business runs alongside a full-time job, which is said plainly here rather than dressed up as round-the-clock support.",
      },
      {
        q: "Are there backups?",
        a: "The site itself lives in version control, so any previous version can be put back live. Where there is a database behind it, Atlas takes an automatic daily snapshot that cannot be switched off, so the data can be restored as well as the code.",
      },
    ],
    ctaTitle: "Keep it working.",
    ctaBody:
      "Tell us what you have and where it is hosted now. You get a straight answer about which plan fits, or that you do not need one.",
  },

  /* ---------------------------------------------------------------- */
  /* Platform - deliberately shorter. These are read by someone who    */
  /* arrived by referral and is checking for a match, not by someone   */
  /* who needs persuading. Padding loses that reader. None carry a     */
  /* process: /platform already sets out how an engagement runs, and   */
  /* repeating it three times would say nothing new.                   */
  /* ---------------------------------------------------------------- */

  {
    slug: "custom-software",
    path: "platform",
    sourceNames: ["Custom applications and portals"],
    metaTitle: "Custom software development",
    metaDescription:
      "Custom web applications, customer portals and staff dashboards built by one senior engineer. TypeScript, React, Next.js, Angular, Node, Java and Spring Boot. Fixed price wherever scope allows.",
    eyebrow: "Applications",
    title: "Custom software development",
    lede: "The point where a website stops being enough: people have to sign in, do something that changes data, and come back tomorrow expecting it to still be there. Portals, dashboards, internal tools, and the integrations tying them to what you already run.",
    included: [
      {
        title: "One engineer, start to finish",
        body: "Database schema to the last pixel, by the person who took the first call. Nothing gets passed between three companies, so nothing falls into the gap between them.",
      },
      {
        title: "Working software, not status reports",
        body: "Deployed to a preview environment from the first week. You click through what exists rather than reading about what is planned.",
      },
      {
        title: "Fixed price wherever the scope allows",
        body: "Most defined projects get a number before work starts. Where scope genuinely cannot be pinned down, you get a rate and an agreed ceiling rather than an open meter.",
      },
      {
        title: "Handover is a supported ending",
        body: "Documentation and a clean handover to your own team is a normal outcome, not a failure. So is a retainer. Both get quoted honestly.",
      },
    ],
    notIncluded: [
      "Work that needs more than one pair of hands - this is one senior engineer, so the scope has to fit what one person can deliver properly",
      "Anything requiring 24/7 on-call. This runs alongside a full-time job, and the timelines you get are honest rather than optimistic",
      "Desktop and robotic process automation of legacy software",
      "Work a large agency would genuinely serve better, which gets said on the first call rather than after three meetings",
    ],
    faqs: [
      {
        q: "What stack do you work in?",
        a: "TypeScript and JavaScript across React, Next.js and Angular; Node and Express or Java and Spring Boot behind them; SQL and MongoDB for data. The full list, including cloud and CI, is on the platform page.",
      },
      {
        q: "Who owns the code?",
        a: "You do, outright - the source, the repository and anything built for you. No licence, no per-seat fee, and nothing that needs our permission to change later. If you want it in your own GitHub organisation from the first commit, that is the normal arrangement rather than a special request.",
      },
      {
        q: "You are one person. What if you are not available?",
        a: "The right question to ask before hiring one engineer instead of a firm. Three things make it survivable: the repository is yours from the start, documentation is part of the delivery rather than an extra, and the stack is deliberately ordinary - TypeScript, React, Node, plain SQL - so another developer can pick it up without needing anything explained. A clean handover is a supported ending here, not a failure.",
      },
      {
        q: "How do we start without committing to a build?",
        a: "A paid, fixed-price assessment. You keep the findings and the prioritised list whatever you decide next, and the fee credits toward the build if you go ahead.",
      },
    ],
    related: {
      title: "Replacing spreadsheets or an old system?",
      body: "New software is only as good as the data loaded into it. We check and clean yours first, so it moves over right.",
      slug: "data-health-check",
      linkText: "See the data health check →",
    },
    ctaTitle: "Describe the problem, not the solution.",
    ctaBody:
      "Tell us what people need to do and what is currently in the way. You get an honest read on whether that is a build, a fix, or something you do not need at all.",
  },

  {
    slug: "automation-and-integrations",
    path: "platform",
    sourceNames: ["Automation & integrations"],
    metaTitle: "Automation and integrations",
    metaDescription:
      "Connecting systems you already run: moving data between them, triggering notifications, and removing the manual steps nobody notices any more. Fixed quote within one business day.",
    eyebrow: "Automation",
    title: "Automation and integrations",
    lede: "Most businesses do not need new software. They need the software they already have to talk to itself, so that somebody stops copying the same data between two screens every morning.",
    included: [
      {
        title: "Moving data between systems you already run",
        body: "Two tools that both hold your customer list, kept in step. An order raised in one place appearing in the other without anybody retyping it.",
      },
      {
        title: "Triggering the things that depend on somebody remembering",
        body: "A notification when a threshold is crossed. A record created when a form arrives. The small events currently held together by one person's attention.",
      },
      {
        title: "Removing the repeated manual step",
        body: "The daily export, the weekly reconciliation, the copy-and-paste everybody stopped noticing because it has always been done that way.",
      },
      {
        title: "Built to fail loudly",
        body: "An integration that stops silently is worse than none at all, because you carry on trusting it. These alert when they break rather than quietly doing nothing.",
      },
    ],
    notIncluded: [
      "Desktop and robotic process automation - if the only way in is by driving a Windows application's interface, this is not the right service",
      "Systems with no API and no usable export. Where a vendor has genuinely closed the door, that gets said early rather than billed for",
      "Replacing a system outright, which is a build rather than an integration",
    ],
    faqs: [
      {
        q: "What can you connect?",
        a: "Anything with an API or a usable export, which is most modern tools. The first question on any integration is whether the door exists at all, and that gets answered before a quote rather than after one.",
      },
      {
        q: "How do I know it is still working?",
        a: "Because it tells you. Failures raise an alert instead of passing silently, which is the whole difference between an integration you can rely on and one you end up checking by hand anyway.",
      },
      {
        q: "How is an integration priced?",
        a: "By what it involves. Two systems with good APIs and a clear rule is a small job; a chain of five with edge cases is not. You get a fixed number before work starts, usually within one business day.",
      },
    ],
    related: {
      title: "Connecting systems that both hold your customers?",
      body: "An integration copies whatever it is given, including the duplicates and the out-of-date addresses. We check and clean the data first, so what gets kept in step is right.",
      slug: "data-health-check",
      linkText: "See the data health check →",
    },
    ctaTitle: "Describe the thing somebody does every morning.",
    ctaBody:
      "If it is the same steps in the same order, it is probably worth automating. You get a straight answer on whether it can be, and what it would cost.",
  },

  {
    slug: "data-health-check",
    path: "platform",
    sourceNames: ["Data health check"],
    metaTitle: "Data health check before you move or import",
    metaDescription:
      "Before you move to a new store, accounting system or CRM, or upload a list: every row of your files or database checked, every problem shown by file, row and cell, and the fixes done for you if you want. Fixed quote within one business day.",
    eyebrow: "Data health check",
    title: "Data health check",
    lede: "Moving to a new system? We find the duplicates, bad emails and broken totals before the import, show you exactly where each one is, and fix them if you want.",
    uses: [
      "Moving to a new online store, such as Shopify",
      "Switching accounting software or bookkeeper",
      "Moving customers into a new CRM or booking system",
      "Uploading a list to Mailchimp or another email tool",
      "Loading a supplier's price list into your store",
    ],
    included: [
      {
        title: "Every row checked",
        body: "Duplicates, missing values, bad emails, impossible dates, negative prices and totals that do not add up, in spreadsheets, exports or a database.",
      },
      {
        title: "A report you can read",
        body: "Plain English, with the file, row and cell of every problem, worst first.",
      },
      {
        title: "The fixes, if you want them",
        body: "We clean it up, ask you about anything unclear, and check it all again.",
      },
    ],
    process: [
      {
        title: "Tell us what you are moving",
        body: "You get a fixed quote within one business day.",
      },
      {
        title: "Share the files",
        body: "Through a private link, never by email.",
      },
      {
        title: "Get the report",
        body: "Every problem and exactly where it is.",
      },
      {
        title: "Get clean files back",
        body: "Ready to import, if you want the fixes.",
      },
    ],
    selfServe: {
      title: "Want to look first, for free?",
      body: "Try GoodToLoad, the tool we built for this. It runs in your browser, so your files never leave your computer.",
      href: "https://goodtoload.com/",
      linkText: "Try GoodToLoad →",
    },
    notIncluded: [
      "Medical or patient records",
      "Card numbers, Social Security numbers or bank details. Remove those columns first and the rest can still be checked",
    ],
    faqs: [
      {
        q: "What happens to my data?",
        a: "It is used for your job only, never shared or uploaded elsewhere, and deleted within 30 days of finishing, or sooner if you ask.",
      },
    ],
    ctaTitle: "Moving soon? Check before you load.",
    ctaBody:
      "Tell us what you are moving and where to. You get a fixed quote within one business day.",
  },

  {
    slug: "playwright-testing",
    path: "platform",
    sourceNames: ["Playwright test automation"],
    metaTitle: "Playwright test automation",
    metaDescription:
      "Automated end-to-end tests over login, checkout, booking and permissions. Cross-browser, wired into your CI, and available on applications we did not build. Fixed quote within one business day.",
    eyebrow: "Test automation",
    title: "Playwright test automation",
    lede: "A suite over the flows that cost you money when they break, running on every push. Available on applications we did not build, which is most of this work.",
    included: [
      {
        title: "The flows that matter, not a coverage number",
        body: "Login, checkout, booking, permissions. Named in the language your business already uses, so a red build says what broke and who it affects rather than which file threw.",
      },
      {
        title: "Three engines",
        body: "Chromium, Firefox and WebKit. The bugs that only show up in Safari are real, and this is usually how they get found before a customer finds them.",
      },
      {
        title: "Wired into your pipeline",
        body: "Runs on every push, in whatever you already use - GitHub Actions, Jenkins, something else. Not a suite somebody has to remember to run.",
      },
      {
        title: "Written to be owned by your team",
        body: "Readable and extendable, handed over with documentation. A clean handover is a supported ending rather than a lost retainer.",
      },
    ],
    notIncluded: [
      "Migrating an existing suite from another framework, and cleaning up somebody else's flaky tests - both tend to become open-ended commitments and are not taken on",
      "Load and performance testing, which is a different discipline with different tools",
      "Manual QA",
    ],
    faqs: [
      {
        q: "Can you test an application you did not build?",
        a: "Yes, and it is the more common engagement. Writing tests does not require having written the application - often the opposite helps, because a fresh reader finds the assumptions the original team stopped being able to see.",
      },
      {
        q: "Will you work in our repository?",
        a: "Yes. Your repo, your branch strategy, your review process. The suite arrives as pull requests like any other work.",
      },
      {
        q: "What does a first test suite cover?",
        a: "The handful of flows that would hurt most if they broke, wired into CI and actually running. The price depends on how many flows matter and how much work it takes to get the application into a testable state, and you get it fixed before work starts.",
      },
    ],
    ctaTitle: "Find out what breaks before your customers do.",
    ctaBody:
      "Tell us which flows would cost you most if they stopped working tomorrow. That is usually the entire scoping conversation.",
  },
];

// A related link to a slug that does not exist would render a link to a 404
// on a live page. Fail the build instead.
for (const service of services) {
  const target = service.related?.slug;
  if (target && !services.some((s) => s.slug === target)) {
    throw new Error(
      `${service.slug} points at related service "${target}", which does not exist`,
    );
  }
}
