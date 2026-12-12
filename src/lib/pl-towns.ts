import { servicePl } from "@/lib/pl";
import { polishServicePath } from "@/lib/pl-services";
import { townPlSlugs } from "@/lib/pl-slugs";
import { townsPlCopy } from "@/lib/pl-towns-copy";
import { paths } from "@/lib/site";
import { serviceForRow } from "@/lib/services";
import { towns, type TownDetail } from "@/lib/towns";

/**
 * The town pages in Polish.
 *
 * towns.ts stays the one source for everything that is not words: the town's
 * name, its neighbours, which three projects it shows. The Polish file holds
 * only the words, joined here. The checks run at build time, so a town added
 * in English without a Polish twin, or with a section or question fewer,
 * fails the build.
 */

/** The words of a town page. Everything else comes from towns.ts. */
export type TownCopy = Pick<
  TownDetail,
  | "metaTitle"
  | "metaDescription"
  | "lede"
  | "local"
  | "faqs"
  | "ctaTitle"
  | "ctaBody"
>;

for (const town of towns) {
  const pl = townsPlCopy[town.slug];
  const where = `pl-towns: ${town.slug}`;
  if (!pl) throw new Error(`${where} has no Polish copy`);
  if (!townPlSlugs[town.slug])
    throw new Error(`${where} has no Polish slug in pl-slugs.ts`);
  for (const key of ["local", "faqs"] as const) {
    if (pl[key].length !== town[key].length)
      throw new Error(
        `${where}: ${key} has ${pl[key].length} items, English has ${town[key].length}`,
      );
  }
}

/** The Polish address of an English town slug. */
export function polishTownPath(englishSlug: string): string {
  return `/pl/${townPlSlugs[englishSlug]}`;
}

/** A town with its words in Polish. Slug and name stay as they are. */
export function townPlFor(town: TownDetail): TownDetail {
  return { ...town, ...townsPlCopy[town.slug] };
}

/** The English town behind a Polish slug, if there is one. */
export function townByPolishSlug(polishSlug: string): TownDetail | undefined {
  const english = Object.keys(townPlSlugs).find(
    (en) => townPlSlugs[en] === polishSlug,
  );
  return english ? towns.find((t) => t.slug === english) : undefined;
}

/** The Polish page for a town named on a page, where there is one. */
export function townHrefPl(name: string): string | undefined {
  const town = towns.find((t) => t.name === name);
  return town ? polishTownPath(town.slug) : undefined;
}

/** The Grow services with their Polish names and Polish pages. */
export function growServiceLinksPl(): { name: string; href: string }[] {
  const grow = paths.find((p) => p.id === "grow")!;
  return grow.services
    .map((row) => {
      const service = serviceForRow("grow", row.name);
      return service
        ? {
            name: servicePl(row.name).name,
            href: polishServicePath(service.slug),
          }
        : null;
    })
    .filter((link): link is { name: string; href: string } => link !== null);
}
