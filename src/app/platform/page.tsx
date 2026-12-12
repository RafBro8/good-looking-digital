import type { Metadata } from "next";

import { PlatformView } from "@/components/PathViews";
import { languageAlternates } from "@/lib/i18n";
import { pathContent } from "@/lib/site";

export const metadata: Metadata = {
  title: pathContent.platform.metaTitle,
  description: pathContent.platform.metaDescription,
  alternates: {
    canonical: "/platform",
    languages: languageAlternates("/platform"),
  },
};

export default function PlatformPage() {
  return <PlatformView locale="en" />;
}
