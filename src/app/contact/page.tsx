import type { Metadata } from "next";

import { ContactView } from "@/components/ContactView";
import { languageAlternates } from "@/lib/i18n";
import { contactWords } from "@/lib/pl-contact";

export const metadata: Metadata = {
  title: contactWords.en.metaTitle,
  description: contactWords.en.metaDescription,
  alternates: {
    canonical: "/contact",
    languages: languageAlternates("/contact"),
  },
};

export default function ContactPage() {
  return <ContactView locale="en" />;
}
