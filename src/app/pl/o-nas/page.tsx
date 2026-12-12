import { AboutView } from "@/components/AboutView";
import { aboutPl } from "@/lib/pl-about";
import { polishMetadata } from "@/lib/pl-meta";

export const metadata = polishMetadata({
  englishPath: "/about",
  title: aboutPl.metaTitle,
  description: aboutPl.metaDescription,
});

export default function PolishAboutPage() {
  return <AboutView locale="pl" />;
}
