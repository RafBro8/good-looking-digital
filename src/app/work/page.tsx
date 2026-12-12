import type { Metadata } from "next";

import { WorkView } from "@/components/WorkView";
import { languageAlternates } from "@/lib/i18n";
import { workMeta } from "@/lib/work";

export const metadata: Metadata = {
  title: workMeta.metaTitle,
  description: workMeta.metaDescription,
  alternates: { canonical: "/work", languages: languageAlternates("/work") },
};

export default function WorkPage() {
  return <WorkView locale="en" />;
}
