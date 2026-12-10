"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { rememberArrival } from "@/lib/arrival";

/**
 * Notes a ?from= tag from one of our own sites, on whichever page it lands.
 * Renders nothing. See src/lib/arrival.ts.
 */
export function RememberArrival() {
  const pathname = usePathname();
  useEffect(() => {
    rememberArrival(window.location.search);
  }, [pathname]);
  return null;
}
