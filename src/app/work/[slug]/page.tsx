import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyView } from "@/components/CaseStudyView";
import { languageAlternates } from "@/lib/i18n";
import { caseStudyProjects, projectByCaseStudySlug } from "@/lib/work";

/**
 * One page per case study, generated from the caseStudy field in work.ts.
 *
 * Only some projects have one, so this route is deliberately sparse: ten rows
 * in the showcase, two pages here. Writing a case study for every row to make
 * the set look complete would mean padding eight of them, and a reader can
 * tell. A row with nothing worth saying simply has no second link.
 *
 * Mirrors services/[slug]: statically generated, dynamicParams false so an
 * unknown slug 404s rather than rendering an empty page for a typo.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({
    slug: project.caseStudy.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectByCaseStudySlug(slug);

  if (!project) return {};

  return {
    title: project.caseStudy.metaTitle,
    description: project.caseStudy.metaDescription,
    alternates: {
      canonical: `/work/${project.caseStudy.slug}`,
      languages: languageAlternates(`/work/${project.caseStudy.slug}`),
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectByCaseStudySlug(slug);

  // Unreachable while dynamicParams is false, and kept anyway: it is what
  // narrows the type, and it is the right behaviour if that flag is flipped.
  if (!project) notFound();

  return <CaseStudyView project={project} locale="en" />;
}
