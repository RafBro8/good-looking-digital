import type { Metadata } from "next";

import { PricingView } from "@/components/PricingView";
import { languageAlternates } from "@/lib/i18n";
import { pricingWords } from "@/lib/pl-pricing";

export const metadata: Metadata = {
  title: pricingWords.en.metaTitle,
  description: pricingWords.en.metaDescription,
  alternates: {
    canonical: "/pricing",
    languages: languageAlternates("/pricing"),
  },
};

export default function PricingPage() {
  return <PricingView locale="en" />;
}
