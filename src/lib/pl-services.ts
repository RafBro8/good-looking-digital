import { PL_SERVICES_BASE, servicePlSlugs } from "@/lib/pl-slugs";
import { growServicesPl } from "@/lib/pl-services-grow";
import { platformServicesPl } from "@/lib/pl-services-platform";
import { services, type ServiceDetail } from "@/lib/services";

/**
 * The service pages in Polish.
 *
 * services.ts stays the one source for everything that is not words: the
 * slug, the path, the rows it quotes for, the related page, the free tool's
 * address. The Polish files hold only the words, and the two are joined here.
 *
 * Every check below runs when the site is built, so a service added in
 * English without its Polish twin, or a Polish page with a question or a
 * section fewer than the English, fails the build rather than going live
 * half translated.
 */

/** The words of a service page. Everything else comes from services.ts. */
export type ServiceCopy = Pick<
  ServiceDetail,
  | "metaTitle"
  | "metaDescription"
  | "eyebrow"
  | "title"
  | "lede"
  | "included"
  | "uses"
  | "process"
  | "notIncluded"
  | "faqs"
  | "ctaTitle"
  | "ctaBody"
> & {
  selfServe?: { title: string; body: string; linkText: string };
  related?: { title: string; body: string; linkText: string };
};

const copy: Record<string, ServiceCopy> = {
  ...growServicesPl,
  ...platformServicesPl,
};

/** Same sections, same number of items, or the build stops. */
function check(service: ServiceDetail, pl: ServiceCopy | undefined) {
  const where = `pl-services: ${service.slug}`;
  if (!pl) throw new Error(`${where} has no Polish copy`);
  if (!servicePlSlugs[service.slug])
    throw new Error(`${where} has no Polish slug in pl-slugs.ts`);

  const lists = ["included", "uses", "process", "notIncluded", "faqs"] as const;
  for (const key of lists) {
    const en = service[key]?.length ?? 0;
    const polish = pl[key]?.length ?? 0;
    if (en !== polish)
      throw new Error(
        `${where}: ${key} has ${polish} items, English has ${en}`,
      );
  }
  for (const key of ["selfServe", "related"] as const) {
    if (Boolean(service[key]) !== Boolean(pl[key]))
      throw new Error(`${where}: ${key} is in one language only`);
  }
}

for (const service of services) check(service, copy[service.slug]);
for (const slug of Object.keys(copy)) {
  if (!services.some((s) => s.slug === slug))
    throw new Error(`pl-services: Polish copy for unknown service "${slug}"`);
}

/** The Polish address of an English service slug. */
export function polishServicePath(englishSlug: string): string {
  return `${PL_SERVICES_BASE}/${servicePlSlugs[englishSlug]}`;
}

/**
 * A service with its words in Polish. The slug stays English on purpose: it
 * is what the quote link, the related link and the page's twin are built
 * from. The Polish address is polishServicePath(slug).
 */
export function servicePlFor(service: ServiceDetail): ServiceDetail {
  const pl = copy[service.slug];
  return {
    ...service,
    ...pl,
    selfServe: service.selfServe && { ...service.selfServe, ...pl.selfServe },
    related: service.related && { ...service.related, ...pl.related },
  };
}

/** The English service behind a Polish slug, if there is one. */
export function serviceByPolishSlug(
  polishSlug: string,
): ServiceDetail | undefined {
  const english = Object.keys(servicePlSlugs).find(
    (en) => servicePlSlugs[en] === polishSlug,
  );
  return english ? services.find((s) => s.slug === english) : undefined;
}
