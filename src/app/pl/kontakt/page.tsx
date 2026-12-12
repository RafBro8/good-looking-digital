import { ContactView } from "@/components/ContactView";
import { contactWords } from "@/lib/pl-contact";
import { polishMetadata } from "@/lib/pl-meta";

export const metadata = polishMetadata({
  englishPath: "/contact",
  title: contactWords.pl.metaTitle,
  description: contactWords.pl.metaDescription,
});

export default function PolishContactPage() {
  return <ContactView locale="pl" />;
}
