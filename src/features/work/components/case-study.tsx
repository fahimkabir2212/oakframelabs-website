import { Reveal } from "@/shared/components/reveal";
import type { Project } from "../data/projects";
import { ProjectPicture } from "./project-picture";

const stacked = "flex flex-col gap-6";

const layouts = {
  /** Picture on the left, text on the right. */
  default: {
    article: "gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-10 lg:gap-18",
    picture: "",
    text: stacked,
    height: "h-[400px] sm:h-[460px]",
  },
  /** Picture on the right. */
  flip: {
    article: "gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-10 lg:gap-18",
    picture: "md:order-1",
    text: stacked,
    height: "h-[430px] sm:h-[460px]",
  },
  /** Text under a wide picture. */
  full: {
    article: "gap-8",
    picture: "",
    text: "grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]",
    height: "h-[400px] sm:h-[540px]",
  },
};

type CaseStudyProps = {
  project: Project;
  layout?: keyof typeof layouts;
};

export function CaseStudy({ project, layout = "default" }: CaseStudyProps) {
  const classes = layouts[layout];

  return (
    <article className={`grid grid-cols-1 items-center ${classes.article}`}>
      <Reveal className={classes.picture}>
        <ProjectPicture project={project} height={classes.height} />
      </Reveal>
      <Reveal className={classes.text}>
        <div className="flex flex-col gap-1.5">
          <p className="text-sm text-quiet">{project.category}</p>
          <h2 className="text-title">{project.title}</h2>
        </div>
        <div className="flex flex-col gap-1.5">
          <h3>The brief</h3>
          <p className="text-quiet">{project.brief}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <h3>What we built</h3>
          <p className="text-quiet">{project.solution}</p>
        </div>
      </Reveal>
    </article>
  );
}
