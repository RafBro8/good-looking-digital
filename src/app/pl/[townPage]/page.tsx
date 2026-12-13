import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TownView } from "@/components/TownView";
import { languageAlternates } from "@/lib/i18n";
import { townPlSlugs } from "@/lib/pl-slugs";
import { polishTownPath, townByPolishSlug, townPlFor } from "@/lib/pl-towns";
import { site } from "@/lib/site";
import { towns } from "@/lib/towns";

/**
 * The town pages in Polish, at /pl/strony-internetowe-<town>. Same layout as
 * the English pages, with the words from pl-towns-copy.ts. The other pages
 * under /pl are static segments and win over this one, and anything that is
 * not a town is the Polish 404.
 */

// True on purpose: an unknown address then reaches notFound() below, inside
// the Polish layout, and gets the Polish 404 (app/pl/not-found.tsx) rendered
// on the server. With false it was turned away before any Polish code ran,
// and the top-level 404 had to guess the language in the browser.
export const dynamicParams = true;

export function generateStaticParams() {
  return towns.map((town) => ({ townPage: townPlSlugs[town.slug] }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ townPage: string }>;
}): Promise<Metadata> {
  const { townPage } = await params;
  const english = townByPolishSlug(townPage);
  if (!english) return { title: "404" };

  const town = townPlFor(english);
  const path = polishTownPath(english.slug);
  const title = `${town.metaTitle} - ${site.name}`;

  // Restated whole: metadata merges one level deep, so a partial openGraph
  // would drop the image the root layout sets.
  return {
    title: town.metaTitle,
    description: town.metaDescription,
    alternates: {
      canonical: path,
      languages: languageAlternates(`/${english.slug}`),
    },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      url: `${site.url}${path}`,
      siteName: site.name,
      title,
      description: town.metaDescription,
      images: [
        { url: "/brand/og-default.png", width: 1200, height: 630, alt: title },
      ],
    },
  };
}

export default async function PolishTownPage({
  params,
}: {
  params: Promise<{ townPage: string }>;
}) {
  const { townPage } = await params;
  const english = townByPolishSlug(townPage);
  if (!english) notFound();

  return <TownView town={townPlFor(english)} locale="pl" />;
}
