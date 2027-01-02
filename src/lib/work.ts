/**
 * The showcase.
 *
 * Two groups, because there are two buyers. A contractor deciding whether we
 * can make their phone ring has no use for a release quality gate, and a
 * technical team evaluating us for software work is not moved by a salon site.
 * Showing both to everyone in one undifferentiated grid serves neither.
 *
 * Every url here is the address the project actually lives at. Where a project
 * has its own domain it is shown on that domain, because a .com says the work
 * was finished and a vercel.app subdomain says it was parked.
 */

export type WorkAudience = "grow" | "platform";

/**
 * How the ready-made offer is priced, in words. Since 28 Nov 2026 the site
 * publishes no prices (see quote.ts); the ready-made sites are a fixed offer,
 * one price whichever of the four, given with the quote.
 */
export const READY_MADE_PRICE_NOTE =
  "One fixed price, whichever of the four you take, and it costs less than a custom build. Ask and you will have it within one business day. Half to start, half when you approve it.";

export type CaseStudySection = { title: string; body: string };

/**
 * The long version of a project, for the reader who clicked.
 *
 * Only some projects have one, and that is the point: a case study is written
 * when there is something worth saying, not generated for every row so the
 * grid looks even. A row without one simply has no second link.
 *
 * There are deliberately no numbers in this shape. No conversion lift, no
 * "40% faster", no visitor counts. There are no paying clients behind these
 * yet, so any figure would be invented, and a portfolio that opens with a
 * fabricated statistic has told you what it is on the first line.
 */
export type CaseStudy = {
  /** URL segment under /work. */
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lede: string;
  /** Who this is for and what was actually wrong. */
  brief: CaseStudySection[];
  /** The decisions worth defending, and the reasoning behind them. */
  decisions: CaseStudySection[];
  /** Said plainly, because saying what you did not build reads as confidence. */
  limits: string[];
  /**
   * What this project *is* commercially: our own product, a demo, or a
   * finished site for sale. Stated outright rather than left to be inferred
   * from a missing client name.
   */
  standing: string;
  ctaTitle: string;
  ctaBody: string;
};

export type WorkProject = {
  id: string;
  name: string;
  /** What it is, in four words or fewer. Sits above the name. */
  kind: string;
  url: string;
  /** The address as a human reads it. */
  host: string;
  /** The line that earns the click. */
  hook: string;
  /** What it actually does. */
  blurb: string;
  /** Honest stack. No padding. */
  built: string[];
  /** Ready-made sites a client can buy as they stand, name included. */
  forSale?: boolean;
  /** The long version, if one has been written. See CaseStudy. */
  caseStudy?: CaseStudy;
};

export type WorkGroup = {
  id: WorkAudience;
  eyebrow: string;
  title: string;
  lede: string;
  projects: WorkProject[];
};

export const workMeta = {
  // "Showcase", matching the nav link and the eyebrow on the page. Neither
  // word is one anybody searches for, so consistency is the only thing this
  // choice can buy, and three different names for one page bought nothing.
  metaTitle: "Showcase",
  metaDescription:
    "Websites, applications and engineering projects built by Good Looking Digital, all live and open in a new tab.",
  eyebrow: "Showcase",
  title: "Thirteen things you can open right now.",
  lede: "Not screenshots, and not a slide deck. Every one of these is live on the public internet, and every link below opens the real thing. Five of them are for sale as they stand.",
};

const localBusiness: WorkProject[] = [
  {
    id: "fade-to-gold",
    name: "Fade to Gold",
    kind: "Wedding films and photography",
    url: "https://fade-to-gold.vercel.app",
    host: "fade-to-gold.vercel.app",
    hook: "The page fades to gold, like the last shot of a wedding film.",
    blurb:
      "A cinematic site for a wedding videographer and photographer. It opens like a film, with letterbox bars sliding back over a silent reel, plays every wedding film full screen, and warms from black to gold as the visitor reaches the enquiry form. A studio panel, open to try from the footer, takes photos straight from a phone or camera, resizes them, lets you drag them into order and adds films from YouTube, with no call to a web developer. Every page is in English and Polish, quick on a phone, and tested in four browsers on every change.",
    built: ["Next.js", "Tailwind", "Playwright", "CI"],
    forSale: true,
  },
  {
    id: "blush-hour",
    name: "Blush Hour",
    kind: "Makeup and hair studio",
    url: "https://blush-hour.vercel.app",
    host: "blush-hour.vercel.app",
    hook: "A wedding morning, planned to the minute.",
    blurb:
      "A makeup and hair studio built around the wedding morning. The planner asks when everyone has to be ready and who needs makeup or hair, then lays out the whole morning chair by chair, with an estimate and a link to send the bridesmaids. You can try a lip colour on your own face in the browser, and the photo never leaves the device. Saved looks and chosen colours go with the booking, and every page is in English and Polish.",
    built: ["Next.js", "Tailwind", "MediaPipe", "Playwright", "CI"],
    forSale: true,
  },
  {
    id: "good-build",
    name: "The Good Build Co.",
    kind: "Residential construction",
    url: "https://thegoodbuildco.com",
    host: "thegoodbuildco.com",
    hook: "A builder's website that does not open with a stock photo of a hard hat on a desk.",
    blurb:
      "A residential construction company from first scroll to quote request. The whole job is convincing a homeowner that these people will turn up on the day they said they would, so the site spends its space on finished work and plain answers rather than on adjectives.",
    built: ["React", "Vite", "Tailwind"],
    forSale: true,
    caseStudy: {
      slug: "the-good-build-co",
      metaTitle:
        "The Good Build Co: a contractor website built to survive the shortlist",
      metaDescription:
        "How a residential construction site is put together: process before portfolio, scope before numbers, and a finished site a contractor can buy outright.",
      eyebrow: "Case study, and for sale",
      title:
        "Homeowners are not choosing a builder. They are ruling builders out.",
      lede: "By the time somebody opens a contractor's website they have three tabs open and they are looking for a reason to close two of them. This site is built around that, which is why it leads with how the work happens rather than with how good the work looks.",
      brief: [
        {
          title: "The fear is not the price, it is the chaos",
          body: "Homeowners who have been burned once are not worried about the number. They are worried about the number moving, about a crew that does not turn up on Tuesday, and about living in the mess for six weeks longer than anyone said. A site that answers only 'look how nice this kitchen is' has not touched the thing they are actually afraid of.",
        },
        {
          title: "Most contractor sites are a gallery and a phone number",
          body: "Beautiful photographs, a list of services, and nothing at all about what happens between the first call and the final invoice. That gap is where the homeowner's imagination fills in the worst version, and the tab gets closed.",
        },
        {
          title: "The shortlist is made in about a minute",
          body: "Three builders get a call, not seven. Everything above the fold is competing for one of those three slots, and nothing below it matters if the page does not earn the scroll.",
        },
      ],
      decisions: [
        {
          title: "Process is a page, not a paragraph",
          body: "Walkthrough, scope and estimate, build schedule, craft closeout. Four named steps with a page of their own, because a homeowner who can picture the sequence stops imagining the chaos. This is the single biggest difference between this site and the gallery-and-a-number template it is competing with.",
        },
        {
          title: "Scope before numbers, in the form as well as the copy",
          body: "The estimate flow opens by asking what needs to work better at home, not what the budget is. Asking for a budget first turns the first contact into a price negotiation before anyone has agreed what the job even is. Asking what is wrong turns it into a conversation, and a conversation is what gets a walkthrough booked.",
        },
        {
          title: "Every project carries a fact, not just a photograph",
          body: "Six week timeline. Four hundred and eighty square feet. Three rooms coordinated. A photograph proves taste, which every competitor also has. A number proves the job was managed, which is the thing the homeowner cannot tell by looking.",
        },
        {
          title: "No stock photo of a hard hat on a desk",
          body: "The imagery is finished rooms, because what the homeowner is buying is the result rather than the labour. Pictures of tools and high-vis vests sell the process to the builder, who already owns both.",
        },
        {
          title: "No backend, deliberately",
          body: "The whole site is static. A contractor running four vans should not be renting a server to host a brochure, and there is nothing here that can fall over at two in the morning. Hosting costs pennies, pages load immediately, and the only moving part is the form.",
        },
      ],
      limits: [
        "In the demo the estimate flow is a simulation and goes nowhere. Wiring it to a real inbox, and testing that it arrives, is part of handover rather than something left for the buyer to discover.",
        "No customer portal, no scheduling, no payments. A brochure site that tries to be an operations tool does both badly, and Kreworx is the answer to the other half.",
        "The numbers on the page are placeholders. Years of experience and projects completed get replaced with the buyer's real ones, or removed.",
        "The photography is stock, so it is somebody else's work. A real contractor supplies their own, which is the one part of this nobody else can do for them.",
        "The Good Build Co. is not a real company, and the site carries a demo notice and a noindex tag. Both come off at handover.",
      ],
      standing: `This is one of five finished sites available to buy outright, for less than a custom build, with the business name and the .com included. You are not commissioning a design, you are buying one that already exists and having it turned into your business.`,
      ctaTitle: "Want this one, with your name on it?",
      ctaBody:
        "The name comes with it, the domain transfers to you, and your services, prices and photographs replace the demo content before anything goes live. Roughly a week from yes to live.",
    },
  },
  {
    id: "front-street",
    name: "Front Street Salon & Spa",
    kind: "Salon and day spa",
    url: "https://front-street-salon.vercel.app",
    host: "front-street-salon.vercel.app",
    hook: "Prices on the page, where a salon's prices belong.",
    blurb:
      "A full salon and day spa, with a booking flow you can walk end to end and gift cards you can buy. Salons that hide their prices lose bookings to the one down the road that does not, so this one puts the number next to the treatment and gets on with it.",
    built: ["Static HTML", "No framework", "No backend"],
    forSale: true,
  },
  {
    id: "front-yard-famous",
    name: "Front Yard Famous",
    kind: "Celebration displays",
    url: "https://big-day-yard-co-demo.vercel.app",
    host: "big-day-yard-co-demo.vercel.app",
    hook: "Enormous letters on a lawn, sold properly.",
    blurb:
      "Birthday and celebration displays, booked by date because the stock is physical and the date is the whole product. A seasonal, deeply local business of exactly the kind a general-purpose template cannot serve without a fight.",
    built: ["React", "Vite", "Node API"],
    forSale: true,
  },
  {
    id: "kreworx",
    name: "Kreworx",
    kind: "Field operations",
    url: "https://kreworx.com",
    host: "kreworx.com",
    hook: "Dispatch, crews, customers and the money, without the clipboard.",
    blurb:
      "Drag a job across the board to reschedule it, watch the crews move on a live map, and send the customer a link that answers 'what time are they coming' so nobody has to pick up the phone. Built for home-services contractors who are currently running the day out of a group chat.",
    built: ["React", "Node", "MongoDB", "Live map", "Realtime"],
    caseStudy: {
      slug: "kreworx",
      metaTitle: "Kreworx: dispatch software for home-services contractors",
      metaDescription:
        "How Kreworx was built: four seats on the same morning, drag-to-reschedule dispatch, and a customer link that replaces the 'what time are they coming' phone call.",
      eyebrow: "Case study",
      title: "The same morning, seen from four different seats",
      lede: "Dispatch software is four products wearing one name. The owner, the dispatcher, the technician and the customer all need the same Tuesday, and every one of them needs it to look different. Kreworx is built around that, and the demo lets you sit in any of the four chairs.",
      brief: [
        {
          title: "The group chat is the system",
          body: "A four-van contractor runs the day across a whiteboard, a paper diary and a group chat, held together by one person who remembers everything. It works, right up until that person takes a holiday, or two people move the same job, or a customer rings about an appointment nobody wrote down.",
        },
        {
          title: "Four people, four different mornings",
          body: "The owner wants to know what got done and what is owed. The dispatcher wants the board and the gaps in it. The technician wants his own day and nobody else's. The customer wants one thing: a time. Software that serves one of them well and the rest badly gets abandoned by the three it failed.",
        },
        {
          title: "The call that costs the most and is worth the least",
          body: "'What time are they coming' is the most common inbound call a service business takes. It interrupts whoever picks up, it tells the customer nothing they could not have been told automatically, and it happens again an hour later.",
        },
      ],
      decisions: [
        {
          title: "Four seats, and no sign-up to reach them",
          body: "The demo opens on a role picker rather than a login. Pick the owner, the dispatcher, the lead technician or the customer, and switch at any time. A single demo account would only ever show one of the four products, and a prospect who saw the dispatcher view would never learn why a technician tolerates carrying it around all day.",
        },
        {
          title: "Drag the job, do not fill in a form",
          body: "Rescheduling happens under pressure, usually with a phone against one ear. A modal with a date picker and a Save button is three decisions where there should be one gesture. The job moves on the board and everyone else's view moves with it.",
        },
        {
          title: "The customer gets a link, not an account",
          body: "Nobody is installing an app to find out when the furnace engineer arrives. The customer receives a text with a link, the link shows the day, and when the job moves the link already knows. No password, nothing to download, and nothing to delete afterwards.",
        },
        {
          title: "The board shows state, not just time",
          body: "A job waiting on a part cannot happen today however much room the calendar says there is. Done, on site, and parts on order each read differently at a glance, because a dispatcher scanning for the next gap is pattern matching rather than reading.",
        },
        {
          title: "The data resets every night",
          body: "It is a demo, so it is built to be broken. Move everything, cancel everything, and it is back by morning. Nothing in it is real: Northline Mechanical, its crews and its customers are all invented.",
        },
      ],
      limits: [
        "It does not take payments. The owner view tells you what is owed, and collecting it is somebody else's job.",
        "No accounting or payroll integration. A contractor already has one of each, and the useful version of this is an export rather than a second place to keep the same numbers.",
        "Map tiles are a free tier, which is right for a demo and would be a paid plan for a real fleet.",
        "It is built for a handful of vans rather than a hundred. The fleet that needs seat-based enterprise pricing is not the one this is for.",
      ],
      standing:
        "Kreworx is our own product rather than client work, which is why it carries no client logo. It exists to be shown, and for the right contractor, to be installed and run as theirs.",
      ctaTitle: "Running the day out of a group chat?",
      ctaBody:
        "Open the demo, sit in whichever chair matches your job, and see whether the board is better than the whiteboard. If it is, the next step is a twenty-minute call about what your version would need.",
    },
  },
  {
    id: "provisio",
    name: "Provisio",
    kind: "Appointment booking",
    url: "https://provisio-ten.vercel.app",
    host: "provisio-ten.vercel.app",
    hook: "Booking for people who sell their time rather than a thing.",
    blurb:
      "Consultants, coaches and tutors. Availability, bookings, reminders and a client view, with unit and end-to-end tests wired into CI so that a change to the calendar cannot quietly break the booking it was supposed to protect.",
    built: ["React", "Node", "MongoDB", "Playwright", "CI"],
  },
  {
    id: "certaops",
    name: "CertaOps",
    kind: "Operations dashboard",
    url: "https://certaops.com",
    host: "certaops.com",
    hook: "Every lead, from the first ring to the final invoice.",
    blurb:
      "Leads, quotes, scheduled jobs and follow-ups on one board. Aimed squarely at the service business currently running on a notebook, a whiteboard and one person's very good memory, which works right up until that person takes a holiday.",
    built: ["React", "Vite", "Tailwind"],
  },
  {
    id: "sealmark",
    name: "Sealmark",
    kind: "Signing",
    url: "https://sealmark.app",
    host: "sealmark.app",
    hook: "Signing that never uploads your document anywhere.",
    blurb:
      "Sign a PDF, a photograph of a paper form, or a plain text file, and seal it so that changing a single byte afterwards shows. The whole thing runs in the browser: the file never leaves the device, which is the one promise most signing services cannot make.",
    built: ["TypeScript", "Browser only", "Installable"],
  },
];

const technical: WorkProject[] = [
  {
    id: "goodtoload",
    name: "GoodToLoad",
    kind: "Data quality",
    url: "https://goodtoload.com",
    host: "goodtoload.com",
    hook: "For the moment somebody hands you a CSV and swears it is clean.",
    blurb:
      "Drop in a spreadsheet or data file and it picks the checks that fit the data, then shows exactly which row and cell to fix. The Python engine runs inside the browser, so the file never leaves the computer, and the same engine checks live databases from the command line and in CI.",
    built: ["Python", "Pyodide", "React", "CI"],
    caseStudy: {
      slug: "goodtoload",
      metaTitle: "GoodToLoad: checking data without uploading it",
      metaDescription:
        "How GoodToLoad was built: a Python data checker that runs inside the browser so files never leave the computer, picks its checks from the data, and lets you change and save the rules.",
      eyebrow: "Case study",
      title: "A data checker that never sees your data",
      lede: "Somebody hands you a spreadsheet and swears it is clean. GoodToLoad checks it and points at the row and cell to fix: duplicate IDs, emails that will bounce, impossible dates, negative prices, orders that do not add up. It runs entirely in your browser, so the file never leaves the computer it is on.",
      brief: [
        {
          title: "Bad data travels quietly",
          body: 'Two products sharing one code. A customer list where "Active" and "active" count as two different things. An export with one unquoted comma that shifts every column after it. Each looks fine in a spreadsheet and breaks something further along: an import, a report, an email that bounces.',
        },
        {
          title: "The person holding the file is not a data engineer",
          body: "The tools that catch this are command-line programs and pipeline steps. The person who actually has the spreadsheet is a shop owner or an office manager, and they need an answer in plain words, about their own file, without installing anything.",
        },
        {
          title: "And the file is usually private",
          body: "Customer lists and order histories are exactly the files nobody should be uploading to a stranger's website to have them checked.",
        },
      ],
      decisions: [
        {
          title: "Python in the browser, and no server",
          body: "The checking engine is ordinary Python, and the website runs that same code inside the browser with Pyodide. There is no server for a file to be sent to, so privacy is not a promise in a policy; it is how the thing is built. The command line, the CI quality gate and the website run identical checks because they are one engine.",
        },
        {
          title: "It picks the checks, but only on strong evidence",
          body: "A file arrives with no rules, so GoodToLoad reads it and decides what each column holds. A check only switches on when the data clearly calls for it: a column that is almost all dates, an ID column that is almost all unique. A clean file has to come back clean, and a test holds it to that.",
        },
        {
          title: "Read the files people actually have",
          body: "Semicolon-separated exports from European accounting tools, Windows-1252 from Excel on Windows, workbooks with a dozen sheets, JSON store exports and SQLite databases. Each is read as it is, and rows that do not line up with the header are reported rather than quietly misread.",
        },
        {
          title: "Change the rules, then see what that changed",
          body: "Every check can be adjusted column by column, or written as a rules file for checks that span several files. After a change it says exactly which problems disappeared and which appeared, and the rules can be saved and run again on next month's export.",
        },
        {
          title: "Tested with the real engine, in a real browser",
          body: "End-to-end tests drop real files into the built site and check the results on every change. They exist because a bug once broke every upload while all of the unit tests passed: the tests ran a stand-in for the engine, and the bug was in how the browser talked to the real one.",
        },
      ],
      limits: [
        "It checks, it does not fix. It tells you which cell is wrong and why, and the fixing happens in your spreadsheet, or we do it for you as a data health check.",
        "Old .xls files need saving as .xlsx first. Live databases are checked from the command line only, because a browser cannot open a database connection.",
        "A browser is slower than a server: a 100,000-row export takes about eight seconds, and a single check is capped at 20 MB.",
        'It cannot guess your business rules. "Every paid order has a captured payment" has to be written down as a rule before it can be checked.',
      ],
      standing:
        "GoodToLoad is our own tool rather than client work, which is why it carries no client logo. It is free to use on the website, on real files.",
      ctaTitle: "Got a spreadsheet you do not quite trust?",
      ctaBody:
        "Drop it into GoodToLoad and see what it finds. It runs in your browser, so the file stays on your computer, and you can download the report when it is done.",
    },
  },
  {
    id: "claritas",
    name: "Claritas E2E",
    kind: "Automated testing",
    url: "https://claritase2e.com",
    host: "claritase2e.com",
    hook: "End-to-end testing for people who do not live in a terminal.",
    blurb:
      "A window into automated test runs with no command line, no IDE and no YAML to edit. Built on the observation that the people who most need to know whether the tests passed are usually the people least equipped to find out.",
    built: ["React", "Node", "Realtime", "Playwright"],
  },
  {
    id: "release-sentinel",
    name: "Release Sentinel",
    kind: "Release quality gate",
    url: "https://release-sentinel-dashboard.vercel.app",
    host: "release-sentinel-dashboard.vercel.app",
    hook: "Answers 'can we ship this?' and shows its working.",
    blurb:
      "Tracks releases, test runs and defects, then returns READY, AT RISK or BLOCKED along with every reason it reached that verdict. The point is the reasons: a gate that only says no teaches nobody anything. Spring Boot and PostgreSQL, with the schema under version control.",
    built: ["Java", "Spring Boot", "PostgreSQL", "Flyway", "Testcontainers"],
  },
];

/**
 * The ready-made offer.
 *
 * A badge saying "available to buy" with no price and no terms is an
 * unfinished sentence on a page that is otherwise trying to close, so the
 * numbers live here and the showcase states them plainly.
 */
export const readyMade = {
  eyebrow: "Ready to buy",
  title: "A finished site, made yours, live in a week",
  lede: "Five of the sites above are built, tested and waiting. You are not commissioning a design, you are buying one that already exists and having it turned into your business.",
  priceHeading: "Less than a custom build",
  priceNote: READY_MADE_PRICE_NOTE,
  includes: [
    {
      title: "The name, and the .com",
      body: "The business name is part of the package and the domain is transferred to you. A name people remember is worth more than most of what a website costs.",
    },
    {
      title: "Your content in place of ours",
      body: "Services, prices, hours, staff and contact details. The demo wording comes out and yours goes in before anything goes live.",
    },
    {
      title: "Forms that reach you",
      body: "Enquiries and bookings arrive in your inbox rather than disappearing. Tested before handover, not after.",
    },
    {
      title: "Live, on your domain",
      body: "Hosting set up, certificate issued, Google Business Profile connected. You get the keys to all of it.",
    },
  ],
  excludes: {
    title: "What it does not include",
    body: "Photographs of your own business, which you supply. Every demo above uses stock imagery, and a site showing somebody else's premises is a promise you cannot keep when a customer walks through the door.",
  },
  careNote:
    "Hosting and care is separate, on a monthly plan you can cancel whenever. The site is yours either way.",
  cta: "Ask for the price",
};

/**
 * Brightwell: one fictional business, built twice.
 *
 * Not a WorkProject, because it is two sites and one comparison page rather
 * than one address, and because it is the one entry where numbers belong. The
 * CaseStudy rule against figures is about invented ones; these are measured,
 * copied from brightwell-after's src/data/compare.json (npm run measure:
 * Lighthouse on a simulated slow phone connection, median of five runs, plus
 * page weight from a full load). Re-measure there and copy them across, never
 * round them in our favour here.
 *
 * Not for sale, because Brightwell is not a real business. The hint at the
 * bottom is that the same rebuild can be done for one that is.
 */
export type BeforeAfterHalf = {
  label: string;
  url: string;
  host: string;
  /** What the visitor is about to open, in a sentence. */
  see: string;
  facts: { label: string; value: string }[];
};

export const beforeAfter = {
  id: "brightwell",
  kind: "Before and after",
  name: "Brightwell Plumbing, Heating & Air",
  badge: "A fictional company, built twice by us",
  hook: "Same business, two websites. Open both on your phone and the numbers stop being abstract.",
  blurb:
    "We built the site most local trades still have, then rebuilt it the way we build for clients, and measured both the same way. Nothing on either is a real company, a real price or a real review.",
  before: {
    label: "Before",
    url: "https://brightwell-before.vercel.app",
    host: "brightwell-before.vercel.app",
    see: "A typical contractor theme: a sliding photo banner, a popup, a chat bubble and three phone numbers to choose from. Most local trade sites still look like this.",
    facts: [
      { label: "Speed score", value: "66 out of 100" },
      { label: "Until a phone shows the page", value: "35.6 seconds" },
      { label: "Download", value: "8.3 MB" },
      { label: "Taps to call", value: "2, from a menu of 3 numbers" },
    ],
  } satisfies BeforeAfterHalf,
  after: {
    label: "After",
    url: "https://brightwell-after.vercel.app",
    host: "brightwell-after.vercel.app",
    see: "Built for somebody whose heat just went out: a troubleshooter with price ranges, booking with arrival windows, and a live technician tracker.",
    facts: [
      { label: "Speed score", value: "92 out of 100" },
      { label: "Until a phone shows the page", value: "2.7 seconds" },
      { label: "Download", value: "468 KB" },
      { label: "Taps to call", value: "1" },
    ],
  } satisfies BeforeAfterHalf,
  measured:
    "Measured with Google Lighthouse on a simulated slow phone connection, the middle of five runs, on 25 November 2026.",
  compareUrl: "https://brightwell-after.vercel.app/compare",
  compareCta: "Compare them side by side",
  hint: "Brightwell is not for sale, because it is not real. If your own site looks more like the left-hand one, the right-hand one is the job we do.",
  hintCta: "Ask about a rebuild",
};

export const workGroups: WorkGroup[] = [
  {
    id: "grow",
    eyebrow: "For local business",
    title: "Websites and software that make the phone ring",
    lede: "Built for the person who owns the business, not for a design award. Five of these are finished sites available to buy outright, business name included.",
    projects: localBusiness,
  },
  {
    id: "platform",
    eyebrow: "For technical teams",
    title: "Engineering projects",
    lede: "Tools built for people who ship software. Test suites, migrations and continuous integration in all of them, because on this side of the fence that is the actual product.",
    projects: technical,
  },
];

export const forSaleCount = localBusiness.filter((p) => p.forSale).length;

/** The count spelt out, for the start of a sentence. */
export function countWord(n: number, words: readonly string[]): string {
  return words[n] ?? String(n);
}

const EN_COUNTS = [
  "None",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
] as const;

export const allProjects: WorkProject[] = workGroups.flatMap((g) => g.projects);

/**
 * The projects that have a written case study, in showcase order.
 *
 * Derived rather than listed, so the sitemap, the route and the showcase all
 * learn about a new one by it existing. The hand-kept copy of a list like this
 * is what broke the build when /work was added.
 */
export const caseStudyProjects: (WorkProject & { caseStudy: CaseStudy })[] =
  allProjects.filter(
    (p): p is WorkProject & { caseStudy: CaseStudy } =>
      p.caseStudy !== undefined,
  );

export function projectByCaseStudySlug(slug: string) {
  return caseStudyProjects.find((p) => p.caseStudy.slug === slug);
}

/** Where a project's case study lives, for the showcase row to link at. */
export function caseStudyHref(project: WorkProject): string | null {
  return project.caseStudy ? `/work/${project.caseStudy.slug}` : null;
}

/**
 * The four shown on the home page: the two strongest ready-made sites, one
 * application for a local business and one engineering project, so a visitor
 * who reads only this row still learns that both halves of the business exist.
 */
const FEATURED_IDS = ["fade-to-gold", "kreworx", "blush-hour", "goodtoload"];

export const featuredProjects: WorkProject[] = FEATURED_IDS.map((id) => {
  const found = allProjects.find((p) => p.id === id);
  if (!found) throw new Error(`featured project "${id}" is not in workGroups`);
  return found;
});

/**
 * Which group a project belongs to, so the home row can colour it correctly.
 * Matched by id rather than by reference: the Polish home page passes a copy
 * with its card lines translated, and a copy is never the same object.
 */
export function audienceOf(project: WorkProject): WorkAudience {
  const group = workGroups.find((g) =>
    g.projects.some((p) => p.id === project.id),
  );
  return group ? group.id : "grow";
}

export const workTeaser = {
  eyebrow: "Showcase",
  title: "Thirteen live projects, not thirteen screenshots",
  lede: `Every site and application we have built is on the public internet, and every one of them opens in a new tab from here. ${countWord(forSaleCount, EN_COUNTS)} are finished sites you can buy outright, business name included.`,
  cta: "See all thirteen",
};
