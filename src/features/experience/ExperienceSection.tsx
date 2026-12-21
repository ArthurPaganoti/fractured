import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackList } from "@/components/ui/StackList";
import { getExperiences } from "@/lib/content/loader";
import type { ExperienceMetadata, WorkMode } from "@/lib/content/schemas";
import { formatPeriod } from "@/lib/format-period";

const workModeLabels: Record<WorkMode, string> = {
  remote: "Remoto",
  "on-site": "Presencial",
  hybrid: "Híbrido",
};

function describePlace(experience: ExperienceMetadata): string {
  return [experience.workMode && workModeLabels[experience.workMode], experience.location]
    .filter(Boolean)
    .join(" · ");
}

function describeCompanyPeriod(experience: ExperienceMetadata): string {
  const newest = experience.positions[0];
  const oldest = experience.positions.at(-1);
  if (!newest || !oldest) {
    return "";
  }
  return formatPeriod(oldest.start, newest.end);
}

export async function ExperienceSection() {
  const experiences = await getExperiences();

  return (
    <section aria-labelledby="experience" className="flex scroll-mt-gutter flex-col gap-gutter">
      <SectionHeading id="experience" title="Experiência" caption="Onde trabalhei" />
      <ol className="flex flex-col gap-gutter">
        {experiences.map(({ slug, metadata: experience }) => {
          const place = describePlace(experience);
          return (
            <li key={slug}>
              <Panel
                aria-labelledby={`experience-${slug}`}
                className="flex flex-col gap-6 p-gutter"
              >
                <div className="flex flex-col gap-1">
                  <h3 id={`experience-${slug}`} className="font-display text-heading uppercase">
                    {experience.company}
                  </h3>
                  <p className="text-caption font-extrabold uppercase">
                    {describeCompanyPeriod(experience)}
                  </p>
                  {place && <p className="text-caption">{place}</p>}
                </div>
                <ol className="flex flex-col gap-6 border-l-4 border-crimson pl-gutter">
                  {experience.positions.map((position) => (
                    <li key={position.start} className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1">
                        <h4 className="text-lead font-extrabold">{position.role}</h4>
                        <p className="text-caption font-extrabold uppercase">
                          {[formatPeriod(position.start, position.end), position.employment]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                      <ul className="flex max-w-reading flex-col gap-2">
                        {position.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex gap-3 before:mt-2.5 before:size-2 before:shrink-0 before:rotate-45 before:bg-crimson"
                          >
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
                {experience.stacks.length > 0 && (
                  <StackList
                    label={`Tecnologias em ${experience.company}`}
                    stacks={experience.stacks}
                  />
                )}
              </Panel>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
