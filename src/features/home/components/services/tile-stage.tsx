"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

/**
 * Client component: the frame of a service tile. It holds the animation of the
 * picture inside until most of the tile is on screen, and plays it again when
 * the mouse enters the tile. The animations are in art-motion.css.
 */
export function TileStage({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || playing) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setPlaying(true);
      },
      { threshold: 0.55 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [playing]);

  function replay(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;

    const animations = event.currentTarget
      .getAnimations({ subtree: true })
      .filter((animation) => animation instanceof CSSAnimation);
    if (animations.some((animation) => animation.playState !== "finished")) return;

    // Skip the pause that the first run starts with
    const start = Math.min(
      ...animations.map((animation) => Number(animation.effect?.getTiming().delay ?? 0)),
    );
    for (const animation of animations) {
      animation.currentTime = start;
      animation.play();
    }
  }

  return (
    <article
      ref={ref}
      data-playing={playing || undefined}
      className={`tile-stage ${className}`}
      onPointerEnter={replay}
    >
      {children}
    </article>
  );
}
