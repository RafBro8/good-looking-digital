import type { Metadata } from "next";

import { HomeView } from "@/components/HomeView";
import { languageAlternates } from "@/lib/i18n";
import { sitePl } from "@/lib/pl";
import { site } from "@/lib/site";

const title = `${site.name} - ${sitePl.tagline}`;

/**
 * The Polish home page. Its own title, description and social card text,
 * because the root layout's are English. The title is absolute so the
 * layout's template does not add the name a second time. openGraph is
 * restated whole, image included: metadata merges one level deep, so a
 * partial object here would drop the image the layout sets.
 */
export const metadata: Metadata = {
  title: { absolute: title },
  description: sitePl.description,
  alternates: { canonical: "/pl", languages: languageAlternates("/") },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: `${site.url}/pl`,
    siteName: site.name,
    title,
    description: sitePl.description,
    images: [
      { url: "/brand/og-default.png", width: 1200, height: 630, alt: title },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: sitePl.description,
    images: ["/brand/og-default.png"],
  },
};

export default function PolishHomePage() {
  return <HomeView locale="pl" />;
}
