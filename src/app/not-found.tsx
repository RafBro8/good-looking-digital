import type { Metadata } from "next";

import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "404",
  description: "Page not found.",
};

/** Every address that matches nothing, in English (see NotFoundView). */
export default function NotFound() {
  return <NotFoundView />;
}
