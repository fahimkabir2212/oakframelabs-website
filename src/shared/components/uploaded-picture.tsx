import Image from "next/image";
import light from "@/shared/assets/light.webp";

type UploadedPictureProps = {
  /** Address of the picture. Without one there is a plain background. */
  url: string | null;
  alt: string | null;
  /** Tailwind height classes, and placement if needed. */
  className: string;
  /** How wide it is on screens. */
  sizes?: string;
  /** For a picture that is in view when the page opens. */
  priority?: boolean;
};

/** A picture that was uploaded in the admin panel. */
export function UploadedPicture({
  url,
  alt,
  className,
  sizes = "(max-width: 1080px) 100vw, 1280px",
  priority = false,
}: UploadedPictureProps) {
  return (
    <div className={`relative overflow-hidden bg-deep ${className}`}>
      <Image
        className="object-cover transition-[scale] duration-700 ease-smooth motion-safe:group-hover/card:scale-[1.03]"
        src={url ?? light}
        alt={(url && alt) || ""}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
    </div>
  );
}
