"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { jumpTo } from "./smooth-scroll";

const minThumb = 40;

/** Track and thumb sizes for the page as it is now. */
function measure(track: HTMLElement) {
  const { scrollHeight } = document.documentElement;
  const view = window.innerHeight;
  const thumb = Math.max(minThumb, (view / scrollHeight) * track.clientHeight);
  return { thumb, maxScroll: scrollHeight - view, room: track.clientHeight - thumb };
}

/**
 * Client component: a thin scrollbar that lies over the page. It takes no width,
 * so pages with and without scrolling line up. scrollbar.css shows it in place of
 * the browser's own where there is a mouse.
 */
export function Scrollbar() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  /** Distance from the top of the thumb to the pointer while dragging. */
  const grip = useRef<number | null>(null);

  useEffect(() => {
    function update() {
      if (!track.current || !thumb.current) return;
      const size = measure(track.current);
      const scrolls = size.maxScroll > 1;
      const top = scrolls ? (window.scrollY / size.maxScroll) * size.room : 0;

      track.current.style.visibility = scrolls ? "" : "hidden";
      thumb.current.style.height = `${size.thumb}px`;
      thumb.current.style.transform = `translateY(${top}px)`;
    }

    update();
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scrollToPointer(event: PointerEvent<HTMLDivElement>) {
    const { maxScroll, room } = measure(event.currentTarget);
    const top = event.clientY - event.currentTarget.getBoundingClientRect().top - (grip.current ?? 0);
    jumpTo((top / room) * maxScroll);
  }

  function grab(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !thumb.current) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    const box = thumb.current.getBoundingClientRect();
    const onThumb = event.clientY >= box.top && event.clientY <= box.bottom;
    grip.current = onThumb ? event.clientY - box.top : box.height / 2;
    if (!onThumb) scrollToPointer(event);
  }

  function release() {
    grip.current = null;
  }

  return (
    <div
      ref={track}
      className="scrollbar group/bar fixed inset-y-1 right-0 z-30 w-3 touch-none"
      style={{ viewTransitionName: "scrollbar" }}
      aria-hidden="true"
      onPointerDown={grab}
      onPointerMove={(event) => {
        if (grip.current !== null) scrollToPointer(event);
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <div
        ref={thumb}
        className="absolute top-0 right-[3px] w-1 rounded-full bg-edge/60 transition-[width,background-color] duration-200 group-hover/bar:w-1.5 group-hover/bar:bg-edge group-active/bar:w-1.5 group-active/bar:bg-edge"
      />
    </div>
  );
}
