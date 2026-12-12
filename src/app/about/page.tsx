import type { Metadata } from "next";

import { AboutView } from "@/components/AboutView";
import { languageAlternates } from "@/lib/i18n";
import { about } from "@/lib/site";

export const metadata: Metadata = {
  title: about.metaTitle,
  description: about.metaDescription,
  alternates: { canonical: "/about", languages: languageAlternates("/about") },
};

export default function AboutPage() {
  return <AboutView locale="en" />;
}
