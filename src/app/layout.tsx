import type { Metadata } from "next";
import { Archivo, Fraunces, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { HtmlLang } from "@/components/HtmlLang";
import { RememberArrival } from "@/components/RememberArrival";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} - ${site.tagline}`,
    template: `%s - ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} - ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: `${site.name} - ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - ${site.tagline}`,
    description: site.description,
    images: ["/brand/og-default.png"],
  },
};

/**
 * Runs before first paint: applies the stored theme so there is no flash of the
 * wrong one, and marks that JS is available so CSS can safely hide content it
 * intends to reveal on scroll.
 *
 * Dark (navy) is the default for everyone, whatever their device is set to:
 * <html> is served with data-theme="dark", and only a choice the visitor made
 * with the switch, kept in localStorage, overrides it. Served in the HTML
 * rather than set here so it holds even with scripts blocked.
 *
 * It also does the two language jobs that cannot wait for hydration (see
 * i18n.ts). A visit to the root goes to the Polish home page before anything
 * paints when the visitor chose Polish with the switch during this visit, or,
 * if they have not, when their phone or browser has Polish as its first
 * language. A choice made with the switch wins for the rest of the visit, so a
 * Polish phone that picked English stays English until the tab is closed.
 * The choice lives in sessionStorage, so closing the browser forgets it (the
 * owner's call, 14 Dec 2026: an English laptop that once clicked PL should not
 * keep opening in Polish). Older visits kept it in localStorage, which is
 * cleared here so it cannot keep anyone in Polish. Only the root is redirected, so an English
 * page someone linked to stays the page they were sent, and so does a search
 * result. And a page under /pl gets lang="pl" on <html>, which the server
 * cannot set from a single root layout.
 */
const boot = `(function(){var d=document.documentElement,p=location.pathname;var c=null;try{c=sessionStorage.getItem('gld-lang');}catch(e){}try{localStorage.removeItem('gld-lang');}catch(e){}if(p==='/'){if(!c){var l=(navigator.languages&&navigator.languages[0])||navigator.language||'';if(l.toLowerCase().indexOf('pl')===0){c='pl';}}if(c==='pl'){location.replace('/pl'+location.search+location.hash);return;}}if(p==='/pl'||p.indexOf('/pl/')===0){d.setAttribute('lang','pl');}try{var t=localStorage.getItem('gld-theme');if(t==='light'||t==='dark'){d.setAttribute('data-theme',t);}}catch(e){}d.setAttribute('data-js','true');})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${fraunces.variable} ${archivo.variable} ${jetbrains.variable}`}
    >
      <body>
        <HtmlLang />
        <Script
          id="gld-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: boot }}
        />
        <RememberArrival />
        {children}
        {/* Anonymous visit counts, no cookies: described on the privacy page. */}
        <Analytics />
      </body>
    </html>
  );
}
