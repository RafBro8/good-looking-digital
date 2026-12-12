import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TownView } from "@/components/TownView";
import { languageAlternates } from "@/lib/i18n";
import { townBySlug, towns } from "@/lib/towns";

/**
 * Town landing pages, at the root so the URL reads web-design-mokena rather
 * than areas/mokena - that is the phrasing people actually search for.
 *
 * A root-level dynamic segment sits alongside /about, /grow and the rest.
 * Static segments win over dynamic ones, so those pages are unaffected, and
 * dynamicParams is false so anything not in towns[] 404s instead of rendering
 * an empty shell. Both are verified by e2e/town-pages.spec.ts rather than
 * trusted.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return towns.map((town) => ({ townPage: town.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ townPage: string }>;
}): Promise<Metadata> {
  const { townPage } = await params;
  const town = townBySlug(townPage);

  if (!town) return {};

  return {
    title: town.metaTitle,
    description: town.metaDescription,
    alternates: {
      canonical: `/${town.slug}`,
      languages: languageAlternates(`/${town.slug}`),
    },
  };
}

export default async function TownPage({
  params,
}: {
  params: Promise<{ townPage: string }>;
}) {
  const { townPage } = await params;
  const town = townBySlug(townPage);

  if (!town) notFound();

  return <TownView town={town} locale="en" />;
}
