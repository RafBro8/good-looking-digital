import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyView } from "@/components/CaseStudyView";
import { polishMetadata } from "@/lib/pl-meta";
import { workProjectPl } from "@/lib/pl-work";
import {
  caseStudyProjects,
  projectByCaseStudySlug,
  type CaseStudy,
  type WorkProject,
} from "@/lib/work";

/**
 * The case studies in Polish. Same slugs as the English pages, under the
 * Polish showcase, with the words from pl-work.ts. Anything else is the
 * Polish 404.
 */

// True on purpose: an unknown address then reaches notFound() below, inside
// the Polish layout, and gets the Polish 404 (app/pl/not-found.tsx) rendered
// on the server. With false it was turned away before any Polish code ran,
// and the top-level 404 had to guess the language in the browser.
export const dynamicParams = true;

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({
    slug: project.caseStudy.slug,
  }));
}

function polishProject(slug: string) {
  const english = projectByCaseStudySlug(slug);
  return english
    ? (workProjectPl(english) as WorkProject & { caseStudy: CaseStudy })
    : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = polishProject(slug);
  if (!project) return { title: "404" };
  return polishMetadata({
    englishPath: `/work/${slug}`,
    title: project.caseStudy.metaTitle,
    description: project.caseStudy.metaDescription,
  });
}

export default async function PolishCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = polishProject(slug);
  if (!project) notFound();
  return <CaseStudyView project={project} locale="pl" />;
}
