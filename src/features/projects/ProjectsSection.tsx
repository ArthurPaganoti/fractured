import Link from "next/link";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackList } from "@/components/ui/StackList";
import { getProjects } from "@/lib/content/loader";

export async function ProjectsSection() {
  const projects = await getProjects();

  return (
    <section aria-labelledby="projects" className="flex scroll-mt-gutter flex-col gap-gutter">
      <SectionHeading id="projects" title="Projetos" caption="Em destaque" />
      <ul className="grid gap-gutter lg:grid-cols-2">
        {projects.map(({ slug, metadata: project }) => (
          <li key={slug} className="flex">
            <Panel
              aria-labelledby={`project-${slug}`}
              className="flex w-full flex-col gap-4 p-gutter"
            >
              <h3 id={`project-${slug}`} className="font-display text-heading uppercase">
                {project.title}
              </h3>
              <p className="max-w-reading flex-1">{project.summary}</p>
              <StackList label={`Tecnologias de ${project.title}`} stacks={project.stacks} />
              <Link
                href={`/projects/${slug}`}
                className="inline-flex min-h-11 items-center self-start border-3 border-ink bg-ink px-4 text-caption font-extrabold text-paper uppercase shadow-caption transition-colors hover:bg-crimson hover:text-on-accent focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson motion-reduce:transition-none"
              >
                Ver projeto <span className="sr-only">{project.title}</span>
              </Link>
            </Panel>
          </li>
        ))}
      </ul>
    </section>
  );
}
