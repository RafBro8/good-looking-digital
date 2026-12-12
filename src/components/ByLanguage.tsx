"use client";

import { usePathname } from "next/navigation";

/**
 * Shows the Polish or the English version of something by the address.
 *
 * Only for the 404 page. An unknown address is handled at the top of the app,
 * outside the Polish layout, so the server does not know which language the
 * visitor was in. Both versions are rendered on the server and passed in; the
 * address picks one, during server rendering as well as in the browser.
 */
export function ByLanguage({
  en,
  pl,
}: {
  en: React.ReactNode;
  pl: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const polish = pathname === "/pl" || pathname.startsWith("/pl/");

  return <>{polish ? pl : en}</>;
}
