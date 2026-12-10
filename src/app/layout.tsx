import type { Metadata } from "next";
import { Archivo, Fraunces, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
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
 */
const boot = `(function(){try{var t=localStorage.getItem('gld-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}document.documentElement.setAttribute('data-js','true');})();`;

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
        <Script
          id="gld-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: boot }}
        />
        <RememberArrival />
        {children}
      </body>
    </html>
  );
}
