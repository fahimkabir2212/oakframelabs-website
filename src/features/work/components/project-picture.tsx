import type { ProjectId } from "../data/projects";
import { AnalyticsPicture } from "./analytics-picture";
import { BankingPicture } from "./banking-picture";
import { SupportPicture } from "./support-picture";

const pictures = {
  analytics: AnalyticsPicture,
  banking: BankingPicture,
  support: SupportPicture,
};

type ProjectPictureProps = {
  id: ProjectId;
  /** Tailwind height classes of the picture. */
  height: string;
  compact?: boolean;
  className?: string;
};

export function ProjectPicture({ id, height, compact, className = "" }: ProjectPictureProps) {
  const Picture = pictures[id];

  return (
    <div className={`stepped-frame @container ${className}`}>
      {/* The frame cuts the outer element, so the picture can grow inside it */}
      <div>
        <div className="transition-[scale] duration-700 ease-smooth motion-safe:group-hover/card:scale-[1.03]">
          <Picture height={height} compact={compact} />
        </div>
      </div>
    </div>
  );
}
