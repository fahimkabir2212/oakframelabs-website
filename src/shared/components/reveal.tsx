"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";

/** Delay between items that come into view together, in milliseconds. */
const stagger = 90;
const maxSteps = 5;

const callbacks = new WeakMap<Element, (delay: number) => void>();
let observer: IntersectionObserver | undefined;

/** One observer for the whole site, so that it sees which items arrive together. */
function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, index) => {
          callbacks.get(target)?.(Math.min(index, maxSteps) * stagger);
          observer?.unobserve(target);
        });
    },
    { rootMargin: "0px 0px -64px" },
  );
  return observer;
}

type RevealProps = {
  as?: "div" | "li";
  id?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Client component: fades its content in and up the first time it scrolls into
 * view. Items that arrive together follow one after another. The content itself
 * stays rendered on the server, and shows at once without JavaScript or with
 * reduced motion. While a page opens it only fades, without moving.
 */
export function Reveal({ as: Tag = "div", id, className = "", children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [delay, setDelay] = useState<number | null>(null);
  const visible = delay !== null;

  useEffect(() => {
    const element = ref.current;
    if (!element || visible) return;

    const shared = getObserver();
    callbacks.set(element, setDelay);
    shared.observe(element);
    return () => shared.unobserve(element);
  }, [visible]);

  return (
    <Tag
      ref={ref as Ref<HTMLDivElement & HTMLLIElement>}
      id={id}
      data-visible={visible || undefined}
      className={`transition-[opacity,translate] duration-800 ease-smooth motion-safe:not-data-visible:translate-y-8 motion-safe:not-data-visible:opacity-0 page-change:not-data-visible:translate-y-0! noscript:translate-y-0! noscript:opacity-100! print:translate-y-0! print:opacity-100! ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
