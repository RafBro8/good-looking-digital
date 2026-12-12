import { Button, Container } from "@/components/ui";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { localizedHref, type Locale } from "@/lib/i18n";
import { notFoundWords } from "@/lib/pl-contact";

/**
 * The page for an address that does not exist, in either language.
 *
 * Full header and footer rather than a bare message: someone who followed a
 * stale link is still a visitor, and the menu is the quickest way back to
 * what they were after.
 */
const quiet =
  "text-ink hover:text-grow text-sm font-semibold transition-colors duration-200";

export function NotFoundView({ locale }: { locale: Locale }) {
  const w = notFoundWords[locale];
  const href = (path: string) => localizedHref(path, locale);
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <section className="py-[clamp(3.5rem,2rem+6vw,7rem)]">
          <Container>
            <p className="label text-grow">{w.eyebrow}</p>
            <h1 className="mt-5 max-w-[16ch] text-5xl">{w.title}</h1>
            <p className="text-ink-2 mt-6 max-w-[46ch] text-xl">{w.body}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href={href("/")} tone="grow">
                {w.home}
              </Button>
              <a href={href("/work")} className={quiet}>
                {w.work}
              </a>
              <a href={href("/contact")} className={quiet}>
                {w.contact}
              </a>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
