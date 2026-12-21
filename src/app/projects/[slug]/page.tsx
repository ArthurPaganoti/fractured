import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Caption } from "@/components/ui/Caption";
import { Panel } from "@/components/ui/Panel";
import { PanelTitle } from "@/components/ui/PanelTitle";
import { StackList } from "@/components/ui/StackList";
import { Icon } from "@/icons/Icon";
import { getProject, listSlugs } from "@/lib/content/loader";
import { formatMonth } from "@/lib/format-period";

export async function generateStaticParams() {
  const slugs = await listSlugs("projects");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) {
    return {};
  }
  return {
    title: `${project.metadata.title} · Fractured`,
    description: project.metadata.summary,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) {
    notFound();
  }
  const { metadata, Content } = project;

  return (
    <main className="flex flex-col gap-gutter">
      <Link
        href="/#projects"
        className="inline-flex min-h-11 items-center self-start text-caption font-extrabold uppercase decoration-crimson decoration-2 underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson"
      >
        ← Todos os projetos
      </Link>
      <Panel aria-labelledby="project-title" className="flex flex-col gap-6 p-gutter">
        <Caption tone="crimson">{formatMonth(metadata.date)}</Caption>
        <PanelTitle id="project-title">{metadata.title}</PanelTitle>
        <p className="max-w-reading text-lead">{metadata.summary}</p>
        <StackList label={`Tecnologias de ${metadata.title}`} stacks={metadata.stacks} />
        <ul aria-label="Links do projeto" className="flex flex-wrap gap-4">
          {metadata.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center gap-2 border-3 border-ink bg-ink px-4 text-caption font-extrabold text-paper uppercase shadow-caption transition-colors hover:bg-crimson hover:text-on-accent focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson motion-reduce:transition-none"
              >
                {link.href.startsWith("https://github.com/") && (
                  <Icon name="github" className="size-5 shrink-0" />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4">
          <Content />
        </div>
      </Panel>
    </main>
  );
}
