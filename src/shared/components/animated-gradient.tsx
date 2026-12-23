"use client";

import { useLayoutEffect, useRef } from "react";

/** The soft lights of the gradient. Their colours and pace are in glow.css. */
const lights = ["navy", "sky", "left", "blue", "teal", "orange"];

/**
 * Client component: the moving background of every page header. Fills its
 * positioned parent. All pages count from the same moment, so that the gradient
 * carries on from one page to the next instead of starting over.
 */
export function AnimatedGradient() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    for (const animation of ref.current?.getAnimations({ subtree: true }) ?? []) {
      animation.startTime = 0;
    }
  }, []);

  return (
    <div ref={ref} className="glow" aria-hidden="true">
      {lights.map((light) => (
        <i key={light} className={light} />
      ))}
    </div>
  );
}
