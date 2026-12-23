"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

type SiteNavProps = {
  links: { href: string; label: string }[];
  children: ReactNode;
};

/** Client component: opens the mobile menu and marks the current page. */
export function SiteNav({ links, children }: SiteNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function closeOnLink(event: MouseEvent<HTMLElement>) {
    if ((event.target as Element).closest("a")) setOpen(false);
  }

  return (
    <>
      <button
        ref={menuButton}
        className="block size-11 cursor-pointer bg-blue p-3 text-white md:hidden"
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M3 8h18M3 16h18" />
        </svg>
      </button>
      <nav
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-18 flex-col border-b border-line-dark bg-deep px-gutter pt-2 pb-6 md:contents`}
        id="site-nav"
        aria-label="Main"
        onClick={closeOnLink}
      >
        <div className="flex flex-col md:flex-row md:gap-10">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              className="border-b border-line-dark text-lg/14 text-mist hover:text-white aria-[current=page]:font-medium aria-[current=page]:text-white md:border-0 md:text-md/11"
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
        {children}
      </nav>
    </>
  );
}
