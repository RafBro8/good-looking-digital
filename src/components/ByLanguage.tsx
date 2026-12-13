"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Shows the Polish or the English version by the address, for the top-level
 * 404 only.
 *
 * Most unknown Polish addresses never get here: the Polish pages send them to
 * app/pl/not-found.tsx, rendered in Polish on the server. What is left is an
 * address with more parts than any Polish page has (/pl/a/b). That 404 is
 * built once, ahead of time, when no address is known, so the server's copy is
 * English, and the address can only be read in the browser.
 *
 * The server snapshot is "English" and the browser's is the real answer, so
 * React hydrates the English it was sent and then swaps, instead of finding
 * the page changed under it (the mismatch error this used to cause).
 */
export function ByLanguage({
  en,
  pl,
}: {
  en: React.ReactNode;
  pl: React.ReactNode;
}) {
  const polish = useSyncExternalStore(
    subscribe,
    () => /^\/pl(\/|$)/.test(window.location.pathname),
    () => false,
  );
  return <>{polish ? pl : en}</>;
}
