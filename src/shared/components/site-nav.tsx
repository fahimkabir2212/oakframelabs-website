"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { AnimatedGradient } from "./animated-gradient";
import { ArrowIcon } from "./icons";
import { jumpTo, lockScroll } from "./smooth-scroll";

type SiteNavProps = {
  links: { href: string; label: string }[];
  children: ReactNode;
};

/** On phones the parts of the menu ease in one after another when it opens. */
const easeIn =
  "max-md:transition-[opacity,translate] max-md:duration-600 max-md:ease-smooth max-md:starting:translate-y-6 max-md:starting:opacity-0";

const buttonLine =
  "absolute left-3 h-0.5 w-5 rounded-full bg-current transition-[translate,rotate] duration-300 ease-smooth";

/** "page" on the page itself, "true" on the pages under it. */
function currentState(pathname: string, href: string) {
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}

/**
 * Client component: marks the current page, and on phones opens the menu over the
 * whole screen. The menu stays open until the next page is there.
 */
export function SiteNav({ links, children }: SiteNavProps) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const menuButton = useRef<HTMLButtonElement>(null);

  // Another page has opened, so the menu is done
  if (openOn !== null && !open) setOpenOn(null);

  useEffect(() => {
    if (!open) return;

    const close = () => setOpenOn(null);
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      menuButton.current?.focus();
    }

    // The page behind holds still, and the Tab key stays in the menu
    const behind = document.querySelectorAll<HTMLElement>("#main, body > footer");
    behind.forEach((element) => (element.inert = true));
    lockScroll(true);

    const wide = window.matchMedia("(width >= 801px)");
    wide.addEventListener("change", close);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      behind.forEach((element) => (element.inert = false));
      lockScroll(false);
      wide.removeEventListener("change", close);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function toggle() {
    if (!open) jumpTo(0);
    setOpenOn(open ? null : pathname);
  }

  function closeOnCurrentPage(event: MouseEvent<HTMLElement>) {
    const link = (event.target as Element).closest("a");
    if (link?.pathname === pathname) setOpenOn(null);
  }

  return (
    <>
      <button
        ref={menuButton}
        className="relative z-1 block size-11 cursor-pointer rounded-full bg-mist text-ink md:hidden"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={toggle}
      >
        <span className={`${buttonLine} top-[17px] ${open ? "translate-y-1 rotate-45" : ""}`} />
        <span className={`${buttonLine} top-[25px] ${open ? "-translate-y-1 -rotate-45" : ""}`} />
      </button>
      <nav
        className={`${open ? "flex opacity-100 starting:opacity-0" : "hidden opacity-0"} fixed inset-0 bg-deep transition-[opacity,display] transition-discrete duration-200 md:contents`}
        id="site-nav"
        aria-label="Main"
        onClick={closeOnCurrentPage}
      >
        <div className="absolute inset-0 after:absolute after:inset-0 after:bg-[linear-gradient(transparent_35%,var(--color-ink))] md:hidden">
          {/* Starts anew with the menu, in step with the gradient of the page */}
          <AnimatedGradient key={String(open)} />
        </div>
        <div
          className="relative flex flex-1 flex-col overflow-y-auto overscroll-contain px-gutter pt-22 pb-8 md:contents"
          data-lenis-prevent
        >
          <div className="mt-auto flex flex-col md:mt-0 md:flex-row md:gap-10">
            {links.map(({ href, label }, index) => (
              <Link
                key={href}
                className={`${easeIn} group/link flex items-center justify-between border-b border-white/15 py-4 text-h1 font-medium text-white md:border-0 md:py-0 md:text-md/11 md:font-normal md:tracking-normal md:text-mist md:hover:text-white md:aria-[current]:font-medium md:aria-[current]:text-white`}
                style={{ transitionDelay: `${140 + index * 60}ms` }}
                href={href}
                aria-current={currentState(pathname, href)}
              >
                {label}
                <ArrowIcon className="size-6 text-white/60 group-aria-[current]/link:hidden md:hidden" />
                <span className="hidden size-2.5 bg-blue group-aria-[current]/link:block md:hidden!" />
              </Link>
            ))}
          </div>
          <div
            className={`${easeIn} mt-8 flex flex-col md:contents`}
            style={{ transitionDelay: `${140 + links.length * 60}ms` }}
          >
            {children}
          </div>
        </div>
      </nav>
    </>
  );
}
