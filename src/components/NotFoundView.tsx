import Link from "next/link";

import { Button, Container } from "@/components/ui";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/** The words, exported so the test reads the same ones. */
export const notFoundWords = {
  eyebrow: "404",
  title: "This page is not here.",
  body: "The address may be mistyped, or the page may have moved. Everything else is still where it was.",
  home: "Go to the home page →",
  work: "See the work",
  contact: "Get in touch",
};

const quiet =
  "text-ink hover:text-grow text-sm font-semibold transition-colors duration-200";

/**
 * The page for an address that does not exist.
 *
 * English for every address, Polish ones included, by the owner's choice
 * (12 Dec 2026): a 404 is understood in any language, and a Polish version
 * needed request-time work on Vercel, which prebuilds this page without
 * knowing the address. lang="en" on the wrapper, because the boot script
 * marks every /pl address Polish and a screen reader should not read this in
 * a Polish voice.
 *
 * Full header and footer rather than a bare message: someone who followed a
 * stale link is still a visitor, and the menu is the quickest way back.
 */
export function NotFoundView() {
  const w = notFoundWords;
  return (
    <div lang="en" className="contents">
      <SiteHeader notFound />
      <main>
        <section className="py-[clamp(3.5rem,2rem+6vw,7rem)]">
          <Container>
            <p className="label text-grow">{w.eyebrow}</p>
            <h1 className="mt-5 max-w-[16ch] text-5xl">{w.title}</h1>
            <p className="text-ink-2 mt-6 max-w-[46ch] text-xl">{w.body}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/" tone="grow">
                {w.home}
              </Button>
              <Link href="/work" className={quiet}>
                {w.work}
              </Link>
              <Link href="/contact" className={quiet}>
                {w.contact}
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
