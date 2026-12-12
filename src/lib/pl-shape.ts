/**
 * Holding Polish copy to the shape of the English it translates.
 *
 * The English copy in site.ts and work.ts is mostly declared `as const`, so
 * its type is the literal English text. `Widen` turns that back into "a
 * string here, a list of these there", which is the type a translation has
 * to meet: every field present, nothing extra, and the same kind of value.
 *
 * Types cannot count list items, so `sameShape` does the rest at build time:
 * the same number of items in every list, the same keys in every object, no
 * empty strings, and every number and flag unchanged (an image's width, a
 * "featured" plan). It runs when the Polish module loads, which is during the
 * build, so a question added to the English FAQ without its Polish twin stops
 * the deploy rather than leaving a gap on the Polish page.
 */

export type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? readonly Widen<U>[]
        : T extends object
          ? { readonly [K in keyof T]: Widen<T[K]> }
          : T;

export function sameShape(en: unknown, pl: unknown, where: string): void {
  if (Array.isArray(en)) {
    if (!Array.isArray(pl)) throw new Error(`${where}: expected a list`);
    if (pl.length !== en.length)
      throw new Error(
        `${where}: ${pl.length} items in Polish, ${en.length} in English`,
      );
    en.forEach((item, i) => sameShape(item, pl[i], `${where}[${i}]`));
    return;
  }

  if (en !== null && typeof en === "object") {
    if (pl === null || typeof pl !== "object" || Array.isArray(pl))
      throw new Error(`${where}: expected an object`);
    const enKeys = Object.keys(en).sort().join(",");
    const plKeys = Object.keys(pl).sort().join(",");
    if (enKeys !== plKeys)
      throw new Error(`${where}: keys differ (${plKeys} vs ${enKeys})`);
    for (const key of Object.keys(en))
      sameShape(
        (en as Record<string, unknown>)[key],
        (pl as Record<string, unknown>)[key],
        `${where}.${key}`,
      );
    return;
  }

  // A sentence that takes a value (a service name, a town) is a function in
  // both languages; only its presence can be checked here.
  if (typeof en === "function") {
    if (typeof pl !== "function")
      throw new Error(`${where}: expected a function in Polish`);
    return;
  }

  if (typeof en === "string") {
    if (typeof pl !== "string" || pl.trim() === "")
      throw new Error(`${where}: missing Polish text`);
    return;
  }

  if (pl !== en)
    throw new Error(`${where}: ${String(pl)} should be ${String(en)}`);
}
