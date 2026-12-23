import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type ProductStageProps = {
  label: string;
  /** Background picture. Without one the background is blue. */
  image?: StaticImageData;
  /** Tailwind height classes, and placement if needed. */
  className: string;
  children: ReactNode;
};

/** The background that a product's app window stands on. */
export function ProductStage({ label, image, className, children }: ProductStageProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden px-[clamp(16px,2vw,28px)] ${image ? "bg-deep" : "bg-blue"} ${className}`}
      role="img"
      aria-label={label}
    >
      {image && (
        <Image
          className="absolute inset-0 size-full object-cover transition-[scale] duration-700 ease-smooth motion-safe:group-hover/card:scale-105"
          src={image}
          alt=""
          sizes="(max-width: 1080px) 100vw, 720px"
        />
      )}
      {children}
    </div>
  );
}

type AppWindowProps = { title: string; dark?: boolean; children: ReactNode };

export function AppWindow({ title, dark = false, children }: AppWindowProps) {
  return (
    <div
      className={`relative w-full max-w-[340px] px-[18px] pt-[22px] text-sm transition-[translate] duration-500 ease-smooth motion-safe:group-hover/card:-translate-y-1.5 sm:px-6 ${
        dark ? "border border-line-dark bg-ink pb-3 text-mist" : "bg-mist pb-[22px] text-ink"
      }`}
    >
      <strong className="block pb-3 text-base/6 font-semibold">{title}</strong>
      {children}
    </div>
  );
}
