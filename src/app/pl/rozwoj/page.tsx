import { GrowView } from "@/components/PathViews";
import { polishMetadata } from "@/lib/pl-meta";
import { pathContentPl } from "@/lib/pl-paths";

export const metadata = polishMetadata({
  englishPath: "/grow",
  title: pathContentPl.grow.metaTitle,
  description: pathContentPl.grow.metaDescription,
});

export default function PolishGrowPage() {
  return <GrowView locale="pl" />;
}
