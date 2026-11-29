import Link from "next/link";

import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { WorkCard } from "@/components/WorkCard";
import { featuredProjects, workTeaser } from "@/lib/work";

/**
 * The showcase, on the home page.
 *
 * /work is behind a nav link, and most visitors never touch nav. Four projects
 * here, spanning both halves of the business, with the rest one click away.
 *
 * Deliberately no thumbnails: the showcase argues that a portfolio of pictures
 * asks to be believed while a portfolio of links does not, and a row of
 * screenshots here would undercut it on the way in.
 */
export function WorkTeaser() {
  return (
    <section className="border-rule border-t py-[clamp(3rem,2rem+4vw,5.5rem)]">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <Eyebrow>{workTeaser.eyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[18ch] text-3xl">{workTeaser.title}</h2>
            </div>
            <Link
              href="/work"
              className="text-ink hover:text-muted text-sm font-semibold transition-colors duration-200"
            >
              {workTeaser.cta} &rarr;
            </Link>
          </div>
          <p className="text-ink-2 measure mt-5">{workTeaser.lede}</p>
        </Reveal>

        <ul className="mt-[clamp(2rem,1.25rem+2.5vw,3rem)] grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 70}>
              <li className="list-none">
                <WorkCard project={project} />
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
