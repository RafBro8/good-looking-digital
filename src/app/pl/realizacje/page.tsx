import { WorkView } from "@/components/WorkView";
import { polishMetadata } from "@/lib/pl-meta";
import { workMetaPl } from "@/lib/pl-work";

export const metadata = polishMetadata({
  englishPath: "/work",
  title: workMetaPl.metaTitle,
  description: workMetaPl.metaDescription,
});

export default function PolishWorkPage() {
  return <WorkView locale="pl" />;
}
