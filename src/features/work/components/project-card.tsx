import Link from "next/link";
import type { Project } from "../data/projects";
import { ProjectPicture } from "./project-picture";

export function ProjectCard({
  project,
  pictureHeight,
}: {
  project: Project;
  pictureHeight: string;
}) {
  return (
    <Link className="group/card flex flex-col gap-4" href="/work">
      <ProjectPicture
        project={project}
        height={pictureHeight}
        compact
        // Side by side on wide screens, the cards have to be as high as each other
        uploadedClass={`${pictureHeight} max-lg:aspect-video max-lg:h-auto!`}
      />
      <div>
        <h3 className="decoration-1 underline-offset-[5px] group-hover/card:underline">
          {project.title}
        </h3>
        <p className="text-quiet">{project.summary}</p>
      </div>
    </Link>
  );
}
