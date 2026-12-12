import { PricingView } from "@/components/PricingView";
import { polishMetadata } from "@/lib/pl-meta";
import { pricingWords } from "@/lib/pl-pricing";

export const metadata = polishMetadata({
  englishPath: "/pricing",
  title: pricingWords.pl.metaTitle,
  description: pricingWords.pl.metaDescription,
});

export default function PolishPricingPage() {
  return <PricingView locale="pl" />;
}
