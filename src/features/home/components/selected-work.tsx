import { ProjectCard, getProjects } from "@/features/work";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { TextLink } from "@/shared/components/text-link";

const sideHeight = "h-[250px] sm:h-[280px] lg:h-[236px]";

/** The first three featured projects. */
export async function SelectedWork() {
  const projects = await getProjects();
  const [main, ...side] = projects.filter(({ featured }) => featured).slice(0, 3);
  if (!main) return null;

  return (
    <Section>
      <Reveal className="flex flex-wrap items-center justify-between gap-x-16 gap-y-3">
        <h2>Selected work</h2>
        <TextLink href="/work">View all work</TextLink>
      </Reveal>
      <div
        className={`grid grid-cols-1 gap-8 ${side.length ? "lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]" : ""}`}
      >
        <Reveal>
          <ProjectCard project={main} pictureHeight="h-[400px] sm:h-[480px] lg:h-[592px]" />
        </Reveal>
        {side.length > 0 && (
          <div className="flex flex-col justify-between gap-8 lg:gap-9">
            {side.map((project) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} pictureHeight={sideHeight} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
