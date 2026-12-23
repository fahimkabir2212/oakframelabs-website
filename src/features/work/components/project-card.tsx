import Link from "next/link";
import type { Project } from "../data/projects";
import { ProjectPicture } from "./project-picture";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="work-card" href="/work">
      <ProjectPicture id={project.id} compact />
      <div>
        <h3>{project.title}</h3>
        <p className="quiet">{project.summary}</p>
      </div>
    </Link>
  );
}
