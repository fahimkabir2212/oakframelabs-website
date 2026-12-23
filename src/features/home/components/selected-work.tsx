import Link from "next/link";
import { ProjectCard, projects } from "@/features/work";

export function SelectedWork() {
  return (
    <section className="section">
      <div>
        <div className="section-head middle">
          <h2>Selected work</h2>
          <Link className="text-link" href="/work">
            View all work
          </Link>
        </div>
        <div className="work-grid">
          <ProjectCard project={projects.analytics} />
          <div className="work-side">
            <ProjectCard project={projects.banking} />
            <ProjectCard project={projects.support} />
          </div>
        </div>
      </div>
    </section>
  );
}
