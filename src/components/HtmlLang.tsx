"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Keeps <html lang> right after client-side navigation.
 *
 * The boot script sets it before first paint on a full load. A link between
 * a Polish and an English page navigates without a reload, so this sets it
 * again from the address whenever the address changes. It lives in the root
 * layout and reads the path rather than resetting itself when the Polish
 * layout unmounts: an unmount reset ran in development whenever React
 * remounted the layout, and left a Polish page marked English for a moment.
 * The content itself is wrapped in lang="pl" either way, which is what a
 * screen reader goes by.
 */
export function HtmlLang() {
  const pathname = usePathname() ?? "/";
  useEffect(() => {
    const polish = pathname === "/pl" || pathname.startsWith("/pl/");
    document.documentElement.setAttribute("lang", polish ? "pl" : "en");
  }, [pathname]);
  return null;
}
