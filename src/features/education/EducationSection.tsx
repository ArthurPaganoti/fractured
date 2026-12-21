import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProfile } from "@/lib/content/loader";
import { formatPeriod } from "@/lib/format-period";

export async function EducationSection() {
  const { metadata: profile } = await getProfile();

  return (
    <section aria-labelledby="education" className="flex scroll-mt-gutter flex-col gap-gutter">
      <SectionHeading id="education" title="Formação" caption="O que estudei" />
      <div className="grid gap-gutter lg:grid-cols-3">
        <Panel aria-labelledby="education-degrees" className="flex flex-col gap-4 p-gutter">
          <h3 id="education-degrees" className="text-lead font-extrabold">
            Graduação
          </h3>
          <ul className="flex flex-col gap-3">
            {profile.education.map((course) => (
              <li key={course.degree}>
                <p className="font-extrabold">{course.degree}</p>
                <p>{course.institution}</p>
                {course.status && <p>{course.status}</p>}
                <p className="text-caption uppercase">{formatPeriod(course.start, course.end)}</p>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel aria-labelledby="education-certifications" className="flex flex-col gap-4 p-gutter">
          <h3 id="education-certifications" className="text-lead font-extrabold">
            Certificações
          </h3>
          <ul className="flex flex-col gap-2">
            {profile.certifications.map((certification) => (
              <li key={certification.name}>
                <span className="font-extrabold">{certification.name}</span>
                {certification.issuer && <span> · {certification.issuer}</span>}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel aria-labelledby="education-languages" className="flex flex-col gap-4 p-gutter">
          <h3 id="education-languages" className="text-lead font-extrabold">
            Idiomas
          </h3>
          <ul className="flex flex-col gap-2">
            {profile.languages.map((language) => (
              <li key={language.name}>
                <span className="font-extrabold">{language.name}</span> · {language.level}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </section>
  );
}
