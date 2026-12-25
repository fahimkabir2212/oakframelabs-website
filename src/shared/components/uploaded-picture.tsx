import Image from "next/image";
import light from "@/shared/assets/light.webp";

type UploadedPictureProps = {
  /** Address of the picture. Without one there is a plain background. */
  url: string | null;
  alt: string | null;
  /** Tailwind height classes, and placement if needed. */
  className: string;
};

/** A picture that was uploaded in the admin panel. */
export function UploadedPicture({ url, alt, className }: UploadedPictureProps) {
  return (
    <div className={`relative overflow-hidden bg-deep ${className}`}>
      <Image
        className="object-cover transition-[scale] duration-700 ease-smooth motion-safe:group-hover/card:scale-[1.03]"
        src={url ?? light}
        alt={(url && alt) || ""}
        fill
        sizes="(max-width: 1080px) 100vw, 1280px"
      />
    </div>
  );
}
