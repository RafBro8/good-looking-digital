import Link from "next/link";

import { BrandMark } from "@/components/BrandMark";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { PhoneNav } from "@/components/PhoneNav";
import { Container } from "@/components/ui";
import { ThemeToggle } from "@/components/ThemeToggle";
import { localizedHref, type Locale } from "@/lib/i18n";
import { phoneNavScript } from "@/lib/phone-nav-script";
import { site } from "@/lib/site";

/**
 * Only routes that exist. A nav link that 404s costs more trust than a shorter
 * menu does.
 *
 * "Showcase" rather than "Work", because it is the heading on the page it
 * leads to and the two should not disagree. It said "Work" while this row
 * carried six links and had to survive 320px; dropping Sign bought the
 * characters back, and the row is a link shorter than it was.
 *
 * Sign is deliberately not here. It is a free tool rather than a service we
 * sell, so it earns a footer link and not a slot in the main nav, where every
 * entry competes with the five that bring in work.
 *
 * Order is the two paths first, then the proof, then the terms. A visitor who
 * does not yet know which door is theirs is not helped by a list of projects,
 * and one who does know wants to see the work before the price.
 */
const nav = [
  { label: { en: "Grow", pl: "Rozwój firmy" }, href: "/grow" },
  { label: { en: "Platform", pl: "Platformy" }, href: "/platform" },
  { label: { en: "Showcase", pl: "Realizacje" }, href: "/work" },
  { label: { en: "Pricing", pl: "Wycena" }, href: "/pricing" },
  { label: { en: "About", pl: "O nas" }, href: "/about" },
];

const bookCall = { en: "Book a call", pl: "Umów rozmowę" } as const;

/**
 * On a Polish page every link goes to the Polish twin where one exists and to
 * the English page where it does not yet (see i18n.ts), so the header never
 * needs editing as pages are translated.
 *
 * `notFound` is for the 404 page: there is no page to switch language on, so
 * the switch offers the two home pages instead.
 */
export function SiteHeader({
  locale = "en",
  notFound = false,
}: {
  locale?: Locale;
  notFound?: boolean;
}) {
  const href = (path: string) => localizedHref(path, locale);
  return (
    <header className="border-rule/70 bg-paper/80 sticky top-0 z-50 border-b backdrop-blur-md">
      {/* The two paths, declared before a single word is read. Lives inside the
          sticky header so the signature stays visible the whole way down. */}
      <div className="flex h-1" aria-hidden="true">
        <span className="bg-grow flex-1" />
        <span className="bg-platform flex-1" />
      </div>

      <Container>
        <div className="flex items-center justify-between gap-2 py-3.5 min-[360px]:gap-3 lg:gap-4">
          {/* Mark plus wordmark. The mark is aria-hidden because the words
              right beside it already say the name. */}
          {/* Below 360px the brand and the phone number cannot both sit on
              this row at full size, so the brand is the one that gives way:
              it may shrink and, in the last resort, ellipsize. The phone
              number never does, because it is the reason a contractor opened
              the header, and a number cut off mid-digits still looks like a
              number and dials nothing.

              Sizing it by hand is not enough on its own - tuned on one
              machine it had seven pixels to spare and still clipped on CI,
              where the font renders wider. min-w-0 plus truncate is the part
              that holds whatever the metrics turn out to be. */}
          <Link
            href={href("/")}
            className="text-ink flex min-w-0 items-center gap-2 sm:gap-2.5"
          >
            <BrandMark className="w-[2.5rem] shrink-0 min-[360px]:w-[3.1rem] sm:w-[3.6rem]" />
            <span className="font-display truncate text-sm font-semibold tracking-tight min-[360px]:text-base sm:text-lg">
              Good Looking <span className="text-grow">Digital</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={href(item.href)}
                className="text-ink-2 hover:text-ink text-sm transition-colors duration-200"
              >
                {item.label[locale]}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={site.phoneHref}
              className="text-ink hover:text-grow -mx-1 px-1 py-3 text-sm font-semibold whitespace-nowrap transition-colors duration-200"
            >
              {site.phone}
            </a>
            {/* Wrapped rather than given a hidden class directly: Tailwind
                resolves competing display utilities by stylesheet order, not
                by class order, so hidden on the component itself loses.
                Below lg the toggle lives in the compact row instead, so
                exactly one is on screen at any width. */}
            <span className="hidden items-center gap-2.5 lg:inline-flex">
              <LanguageSwitch locale={locale} notFound={notFound} />
              <ThemeToggle locale={locale} />
            </span>
            <Link
              href={href("/contact")}
              className="bg-ink text-paper hover:bg-ink-2 hidden px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 sm:inline-block"
            >
              {bookCall[locale]}
            </Link>
          </div>
        </div>

        {/* Phones and tablets get their own row. Without it the only way off
            the current page is to scroll to the footer of it. Four links fit
            across a 375px screen, which is why this is a row rather than a
            hamburger - a menu you must open to reveal four words is a tap
            nobody needs to make.

            The handover is at lg, not md. The single-row desktop header needs
            799px for its three groups and md turns it on at 768, so it wrapped
            and pushed the page sideways at exactly iPad-portrait width. This
            layout is comfortable there. */}
        <div className="border-rule/60 flex items-center justify-between gap-3 border-t py-0.5 lg:hidden">
          {/* py-3 on the links rather than the row: it buys a 44px tap target
              on a control a contractor uses one-handed, and costs nothing in
              header height because the row's own padding shrinks to match. */}
          {/* The fifth link put the theme toggle 7px past the viewport at 320.
              Sizing the gap to buy those pixels back is what failed last time:
              it held locally and lost on CI, where the same text renders wider.
              So the layout decides instead: PhoneNav shows the links that fit
              on this screen and puts the rest under More, and the controls
              beside it are never pushed. */}
          <PhoneNav
            locale={locale}
            items={nav.map((item) => ({
              href: href(item.href),
              label: item.label[locale],
            }))}
          />
          {/* Straight after the menu, so it is measured before first paint. */}
          <script dangerouslySetInnerHTML={{ __html: phoneNavScript }} />
          {/* The language switch joins the toggle on the side that may never
              be pushed off screen; the nav is the part that gives way. */}
          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitch
              locale={locale}
              notFound={notFound}
              className="[&_a]:py-3"
            />
            <ThemeToggle className="shrink-0 py-3" locale={locale} iconOnly />
          </div>
        </div>
      </Container>
    </header>
  );
}
