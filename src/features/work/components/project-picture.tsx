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
      <Picture height={height} compact={compact} />
    </div>
  );
}
