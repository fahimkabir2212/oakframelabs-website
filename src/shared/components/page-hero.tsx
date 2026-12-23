import type { ReactNode } from "react";
import { AnimatedGradient } from "./animated-gradient";

type PageHeroProps = {
  /** Height and top padding. Replaces the default. */
  sizeClass?: string;
  /** Layout of the content. Replaces the default column. */
  contentClass?: string;
  children: ReactNode;
};

/**
 * The hero of every page but the home page: the same animated gradient, fading
 * into the page below. On a short page it
 * grows, so that the footer sits at the bottom of the screen.
 */
export function PageHero({
  sizeClass = "min-h-[400px] pt-18 sm:min-h-[480px]",
  contentClass = "flex flex-col justify-end gap-6 sm:justify-center",
  children,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex shrink-0 grow overflow-hidden bg-deep px-gutter pb-10 after:absolute after:inset-x-0 after:top-[55%] after:bottom-0 after:bg-[linear-gradient(transparent,var(--color-ink))] sm:pt-22 sm:pb-16 ${sizeClass}`}
    >
      <AnimatedGradient />
      <div className={`relative z-1 mx-auto max-w-page flex-1 ${contentClass}`}>{children}</div>
    </section>
  );
}

export function Lead({ className = "max-w-[480px]", children }: { className?: string; children: ReactNode }) {
  return <p className={`text-lead text-soft ${className}`}>{children}</p>;
}
