import type { Metadata } from "next";

import { ByLanguage } from "@/components/ByLanguage";
import { NotFoundView } from "@/components/NotFoundView";

// "404" reads the same in both languages. The page's own language is picked
// from the address on the client, too late for the server-rendered <title>.
export const metadata: Metadata = {
  title: "404",
  description: "Page not found. Nie ma takiej strony.",
};

/**
 * Every address that matches nothing, in the language of the address: an
 * unknown page under /pl gets the Polish version.
 */
export default function NotFound() {
  return (
    <ByLanguage
      en={<NotFoundView locale="en" />}
      pl={<NotFoundView locale="pl" />}
    />
  );
}
