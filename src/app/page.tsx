import type { Metadata } from "next";

import { HomeView } from "@/components/HomeView";
import { languageAlternates } from "@/lib/i18n";

/**
 * Title and description are inherited from the root layout. The canonical is
 * not inherited and has to be stated: without it the same page served from
 * the vercel.app deployment URL is a second, competing copy. The language
 * alternates point Google at the Polish twin, so a search in Polish gets that
 * page and a search in English gets this one.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/", languages: languageAlternates("/") },
};

export default function HomePage() {
  return <HomeView locale="en" />;
}
