import type { ProjectId } from "../data/projects";
import { AnalyticsPicture } from "./analytics-picture";
import { BankingPicture } from "./banking-picture";
import { SupportPicture } from "./support-picture";

const pictures = {
  analytics: AnalyticsPicture,
  banking: BankingPicture,
  support: SupportPicture,
};

export function ProjectPicture({ id, compact }: { id: ProjectId; compact?: boolean }) {
  const Picture = pictures[id];

  return (
    <div className="frame">
      <Picture compact={compact} />
    </div>
  );
}
