import type { Metadata } from "next";

import { GrowView } from "@/components/PathViews";
import { languageAlternates } from "@/lib/i18n";
import { pathContent } from "@/lib/site";

export const metadata: Metadata = {
  title: pathContent.grow.metaTitle,
  description: pathContent.grow.metaDescription,
  alternates: { canonical: "/grow", languages: languageAlternates("/grow") },
};

export default function GrowPage() {
  return <GrowView locale="en" />;
}
