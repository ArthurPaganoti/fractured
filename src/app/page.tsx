import { ContactSection } from "@/features/contact/ContactSection";
import { EducationSection } from "@/features/education/EducationSection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { IntroSection } from "@/features/intro/IntroSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { StackSection } from "@/features/stack/StackSection";
import { StorySection } from "@/features/story/StorySection";

export default function HomePage() {
  return (
    <main className="flex flex-col gap-section">
      <IntroSection />
      <StorySection />
      <ExperienceSection />
      <ProjectsSection />
      <StackSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
