import type { Metadata } from "next";
import { ProjectCard } from "@/components/stories/project-card";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/motion/reveal";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Stories",
  description: "Films and photography from Lumen Haul.",
};

export default function StoriesPage() {
  return (
    <PageShell>
      <h1 className="sr-only">Stories</h1>
      <section className="grid grid-cols-1 gap-x-4 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          // Every card rises in on mount, all at once. They used to wait for
          // scroll, which left the second row blank on first load: its top
          // sits just below the 85% trigger line, so the page opened looking
          // like it held one row. The grid is the whole page — nothing in it
          // should wait to be scrolled to.
          <Reveal key={project.slug} y={32} immediate>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </section>
    </PageShell>
  );
}
