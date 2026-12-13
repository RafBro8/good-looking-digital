import { SignView } from "@/components/SignView";
import { polishMetadata } from "@/lib/pl-meta";
import { signingPl } from "@/lib/pl-sign";

export const metadata = polishMetadata({
  englishPath: "/sign",
  title: signingPl.metaTitle,
  description: signingPl.metaDescription,
});

export default function PolishSignPage() {
  return <SignView locale="pl" />;
}
