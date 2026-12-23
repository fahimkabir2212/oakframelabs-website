import type { Project } from "../data/projects";
import { ProjectPicture } from "./project-picture";

type CaseStudyProps = {
  project: Project;
  /** "full" puts the text under a wide picture, "flip" puts the picture on the right. */
  layout?: "full" | "flip";
};

export function CaseStudy({ project, layout }: CaseStudyProps) {
  return (
    <article className={layout ? `case ${layout}` : "case"}>
      <ProjectPicture id={project.id} />
      <div className="case-text">
        <div>
          <p className="quiet small">{project.category}</p>
          <h2 className="case-title">{project.title}</h2>
        </div>
        <div>
          <h3>The brief</h3>
          <p className="quiet">{project.brief}</p>
        </div>
        <div>
          <h3>What we built</h3>
          <p className="quiet">{project.solution}</p>
        </div>
      </div>
    </article>
  );
}
