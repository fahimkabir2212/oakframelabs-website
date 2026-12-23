import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  image: StaticImageData;
  /** Mirrors the background picture. */
  flip?: boolean;
  /** Extra classes for the background picture, such as its position. */
  imageClass?: string;
  /** Height and top padding. Replaces the default. */
  sizeClass?: string;
  /** Layout of the content. Replaces the default column. */
  contentClass?: string;
  children: ReactNode;
};

/** The hero of every page but the home page: a picture that fades into the page below. */
export function PageHero({
  image,
  flip = false,
  imageClass = "",
  sizeClass = "min-h-[400px] pt-18 sm:min-h-[480px]",
  contentClass = "flex flex-col justify-end gap-6 sm:justify-center",
  children,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex overflow-hidden bg-deep px-gutter pb-10 after:absolute after:inset-x-0 after:top-[38%] after:bottom-0 after:bg-[linear-gradient(transparent,rgb(11_12_15/0.9)_55%,var(--color-ink))] sm:pt-22 sm:pb-16 sm:after:top-[60%] sm:after:bg-[linear-gradient(transparent,var(--color-ink))] ${sizeClass}`}
    >
      <Image
        className={`absolute inset-0 size-full object-cover ${flip ? "-scale-x-100" : ""} ${imageClass}`}
        src={image}
        alt=""
        sizes="100vw"
        preload
      />
      <div className={`relative z-1 mx-auto max-w-page flex-1 ${contentClass}`}>{children}</div>
    </section>
  );
}

export function Lead({ className = "max-w-[480px]", children }: { className?: string; children: ReactNode }) {
  return <p className={`text-lead text-soft ${className}`}>{children}</p>;
}
