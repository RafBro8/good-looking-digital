import { HtmlLang } from "@/components/HtmlLang";

/**
 * Every Polish page. See i18n.ts for why this is a nested layout marking its
 * content lang="pl" rather than a second root layout.
 *
 * display: contents, so the wrapper adds a language and no box: the sticky
 * header and every full-bleed section lay out exactly as they do in English.
 */
export default function PolishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="pl" className="contents">
      <HtmlLang lang="pl" />
      {children}
    </div>
  );
}
