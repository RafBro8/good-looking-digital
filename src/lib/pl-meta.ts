import type { Metadata } from "next";

import { languageAlternates, polishPathFor } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * Metadata for a translated page: the Polish title and description, the
 * Polish address as canonical, and both languages as alternates.
 *
 * openGraph is restated whole, image included: metadata merges one level
 * deep, so a partial object would drop the image the root layout sets. The
 * title goes through the layout's template, which adds the business name.
 */
export function polishMetadata({
  englishPath,
  title,
  description,
}: {
  englishPath: string;
  title: string;
  description: string;
}): Metadata {
  const path = polishPathFor(englishPath);
  if (!path) throw new Error(`${englishPath} has no Polish twin in i18n.ts`);
  const full = `${title} - ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path, languages: languageAlternates(englishPath) },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      url: `${site.url}${path}`,
      siteName: site.name,
      title: full,
      description,
      images: [
        { url: "/brand/og-default.png", width: 1200, height: 630, alt: full },
      ],
    },
  };
}
