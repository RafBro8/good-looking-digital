import type { Metadata } from "next";

import { SignView } from "@/components/SignView";
import { languageAlternates } from "@/lib/i18n";
import { signing } from "@/lib/site";

export const metadata: Metadata = {
  title: signing.metaTitle,
  description: signing.metaDescription,
  alternates: { canonical: "/sign", languages: languageAlternates("/sign") },
};

export default function SignPage() {
  return <SignView locale="en" />;
}
