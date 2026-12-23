import { ProjectCard, projects } from "@/features/work";
import { Section } from "@/shared/components/section";
import { TextLink } from "@/shared/components/text-link";

const sideHeight = "h-[250px] sm:h-[280px] lg:h-[236px]";

export function SelectedWork() {
  return (
    <Section>
      <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-3">
        <h2>Selected work</h2>
        <TextLink href="/work">View all work</TextLink>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <ProjectCard
          project={projects.analytics}
          pictureHeight="h-[400px] sm:h-[480px] lg:h-[592px]"
        />
        <div className="flex flex-col justify-between gap-8 lg:gap-9">
          <ProjectCard project={projects.banking} pictureHeight={sideHeight} />
          <ProjectCard project={projects.support} pictureHeight={sideHeight} />
        </div>
      </div>
    </Section>
  );
}
