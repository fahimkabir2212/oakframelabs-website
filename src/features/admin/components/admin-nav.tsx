"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { callApi } from "../call-api";
import { contentKinds, entryKinds } from "../data/kinds";

const links = [
  { href: "/admin", title: "Overview" },
  ...Object.entries(entryKinds).map(([kind, { title }]) => ({ href: `/admin/entries/${kind}`, title })),
  ...Object.entries(contentKinds).map(([kind, { title }]) => ({
    href: `/admin/content/${kind}`,
    title,
  })),
  { href: "/admin/team", title: "Team" },
];

const item =
  "block rounded-md px-3 py-2 text-md whitespace-nowrap text-quiet-dark hover:text-white aria-[current]:bg-raised aria-[current]:font-medium aria-[current]:text-white";

async function signOut() {
  await callApi("/api/auth/logout", "POST");
  // A full page load, so that the browser forgets what it has shown
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign("/admin/login");
}

/** Client component: marks the page that is open. */
export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex min-w-0 grow gap-1 md:flex-col" aria-label="Admin panel">
      <div className="flex min-w-0 grow gap-1 overflow-x-auto [scrollbar-width:none] md:flex-col">
        {links.map(({ href, title }) => {
          const isOpen = pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));
          return (
            <Link key={href} className={item} href={href} aria-current={isOpen ? "page" : undefined}>
              {title}
            </Link>
          );
        })}
      </div>
      <Link className={`${item} max-md:hidden`} href="/">
        Open the website
      </Link>
      <button className={`${item} cursor-pointer text-left`} type="button" onClick={signOut}>
        Sign out
      </button>
    </nav>
  );
}
