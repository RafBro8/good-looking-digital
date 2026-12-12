import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceView } from "@/components/ServiceView";
import { languageAlternates } from "@/lib/i18n";
import { serviceBySlug, services } from "@/lib/services";

/**
 * One page per service, generated from src/lib/services.ts. The layout is
 * ServiceView, shared with the Polish pages under /pl/uslugi.
 *
 * Statically generated at build time. dynamicParams is false so a slug that is
 * not in the list 404s rather than being rendered on demand - there is no
 * database behind this, so an unknown slug can only ever be a typo or a stale
 * link, and rendering an empty page for it would be worse than a 404.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
      languages: languageAlternates(`/services/${service.slug}`),
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  // Unreachable while dynamicParams is false, and kept anyway: it is what
  // makes the type narrow, and it is the correct behaviour if that flag is
  // ever flipped.
  if (!service) notFound();

  return <ServiceView service={service} locale="en" />;
}
