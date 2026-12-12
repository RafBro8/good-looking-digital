import { PlatformView } from "@/components/PathViews";
import { polishMetadata } from "@/lib/pl-meta";
import { pathContentPl } from "@/lib/pl-paths";

export const metadata = polishMetadata({
  englishPath: "/platform",
  title: pathContentPl.platform.metaTitle,
  description: pathContentPl.platform.metaDescription,
});

export default function PolishPlatformPage() {
  return <PlatformView locale="pl" />;
}
