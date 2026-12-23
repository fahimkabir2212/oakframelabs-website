import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  /** Class that a feature's stylesheet uses to adjust its own hero. */
  name: string;
  image: StaticImageData;
  /** Mirrors the background picture. */
  flip?: boolean;
  children: ReactNode;
};

export function PageHero({ name, image, flip = false, children }: PageHeroProps) {
  return (
    <section className={`hero ${name}`}>
      <Image className={flip ? "hero-bg flip" : "hero-bg"} src={image} alt="" sizes="100vw" preload />
      <div className="hero-inner">{children}</div>
    </section>
  );
}
