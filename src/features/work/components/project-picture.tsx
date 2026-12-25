import type { ComponentType } from "react";
import { UploadedPicture } from "@/shared/components/uploaded-picture";
import { pictureShapes } from "@/shared/config/picture-shapes";
import type { Project } from "../data/projects";
import { AnalyticsPicture } from "./analytics-picture";
import { BankingPicture } from "./banking-picture";
import { SupportPicture } from "./support-picture";

type Picture = ComponentType<{ height: string; compact?: boolean }>;

const pictures: Partial<Record<string, Picture>> = {
  analytics: AnalyticsPicture,
  banking: BankingPicture,
  support: SupportPicture,
};

type ProjectPictureProps = {
  project: Project;
  /** Tailwind height classes of a drawn picture. */
  height: string;
  compact?: boolean;
  /** The box of an uploaded picture. It shows the whole picture unless something else is given. */
  uploadedClass?: string;
  className?: string;
};

export function ProjectPicture({
  project,
  height,
  compact,
  uploadedClass = pictureShapes.projects.className,
  className = "",
}: ProjectPictureProps) {
  const { imageUrl, imageAlt, picture } = project;
  const Drawn = imageUrl ? undefined : pictures[picture ?? ""];

  return (
    <div className={`stepped-frame @container ${className}`}>
      {/* The frame cuts the outer element, so the picture can grow inside it */}
      <div>
        {Drawn ? (
          <div className="transition-[scale] duration-700 ease-smooth motion-safe:group-hover/card:scale-[1.03]">
            <Drawn height={height} compact={compact} />
          </div>
        ) : (
          <UploadedPicture url={imageUrl} alt={imageAlt} className={uploadedClass} />
        )}
      </div>
    </div>
  );
}
