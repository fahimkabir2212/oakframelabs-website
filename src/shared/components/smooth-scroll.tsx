"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

let lenis: Lenis | undefined;

/** Scrolls at once, and stops any smooth scrolling that is still going on. */
export function jumpTo(top: number) {
  if (lenis) lenis.scrollTo(top, { immediate: true });
  else window.scrollTo({ top, behavior: "instant" });
}

/** Holds the page still while something lies over it. */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}

/**
 * Client component: eases mouse wheel, trackpad and keyboard scrolling. Touch screens keep
 * their own scrolling, and Lenis steps aside for visitors who prefer reduced motion.
 * It also tells the page transition how far the page before was scrolled.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const lastScroll = useRef(0);

  useEffect(() => {
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      // Links to a place on the same page
      anchors: true,
      smoothKeyboard: true,
      // Text areas and other scrolling parts scroll on their own
      allowNestedScroll: true,
      // A new page starts at the top, without leftover movement
      stopInertiaOnNavigate: true,
    });

    // The browser scrolls to the focused element itself, so let go first
    function stopOnTab(event: KeyboardEvent) {
      if (event.key === "Tab") jumpTo(window.scrollY);
    }
    document.addEventListener("keydown", stopOnTab);

    return () => {
      document.removeEventListener("keydown", stopOnTab);
      lenis?.destroy();
      lenis = undefined;
    };
  }, []);

  useEffect(() => {
    function saveScroll() {
      lastScroll.current = window.scrollY;
    }

    saveScroll();
    window.addEventListener("scroll", saveScroll, { passive: true });
    return () => window.removeEventListener("scroll", saveScroll);
  }, []);

  // Before the new page is painted
  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const root = document.documentElement;
    root.dataset.navigated = "true";
    root.style.setProperty("--page-scroll", `${lastScroll.current}px`);
  }, [pathname]);

  return null;
}
