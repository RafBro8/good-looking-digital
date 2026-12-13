import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceView } from "@/components/ServiceView";
import { languageAlternates } from "@/lib/i18n";
import {
  polishServicePath,
  serviceByPolishSlug,
  servicePlFor,
} from "@/lib/pl-services";
import { servicePlSlugs } from "@/lib/pl-slugs";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/**
 * The service pages in Polish, at Polish addresses (pl-slugs.ts). Same
 * layout as the English pages, with the words from pl-services.ts. Static,
 * and anything not in the list is a 404, exactly like the English pages.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: servicePlSlugs[service.slug] }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const english = serviceByPolishSlug(slug);
  if (!english) return {};

  const service = servicePlFor(english);
  const path = polishServicePath(english.slug);
  const title = `${service.metaTitle} - ${site.name}`;

  // openGraph is restated whole, image included: metadata merges one level
  // deep, so a partial object would drop the image the root layout sets.
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: path,
      languages: languageAlternates(`/services/${english.slug}`),
    },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      url: `${site.url}${path}`,
      siteName: site.name,
      title,
      description: service.metaDescription,
      images: [
        { url: "/brand/og-default.png", width: 1200, height: 630, alt: title },
      ],
    },
  };
}

export default async function PolishServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const english = serviceByPolishSlug(slug);
  if (!english) notFound();

  return <ServiceView service={servicePlFor(english)} locale="pl" />;
}
