"use client";

import {
  BriefcaseIcon,
  ChevronsUpDownIcon,
  ExternalLinkIcon,
  FileUserIcon,
  FolderKanbanIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MailIcon,
  MonitorPlayIcon,
  NewspaperIcon,
  PackageIcon,
  PanelBottomIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/shared/components/logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/shared/ui/sidebar";
import { callApi } from "../call-api";
import { contentKinds, entryKinds, type EntryKind } from "../data/kinds";

type Item = { href: string; title: string; icon: LucideIcon; kind?: EntryKind };

const groups: { title?: string; items: Item[] }[] = [
  { items: [{ href: "/admin", title: "Dashboard", icon: LayoutDashboardIcon }] },
  {
    title: "Inbox",
    items: [
      { kind: "messages", icon: MailIcon },
      { kind: "demos", icon: MonitorPlayIcon },
      { kind: "applications", icon: FileUserIcon },
    ].map(({ kind, icon }) => ({
      kind: kind as EntryKind,
      icon,
      href: `/admin/entries/${kind}`,
      title: entryKinds[kind as EntryKind].title,
    })),
  },
  {
    title: "Website",
    items: [
      {
        href: "/admin/content/projects",
        title: contentKinds.projects.title,
        icon: FolderKanbanIcon,
      },
      { href: "/admin/content/products", title: contentKinds.products.title, icon: PackageIcon },
      { href: "/admin/content/jobs", title: contentKinds.jobs.title, icon: BriefcaseIcon },
      { href: "/admin/content/posts", title: contentKinds.posts.title, icon: NewspaperIcon },
      { href: "/admin/footer", title: "Footer", icon: PanelBottomIcon },
    ],
  },
  { title: "Settings", items: [{ href: "/admin/team", title: "Team", icon: UsersIcon }] },
];

async function signOut() {
  await callApi("/api/auth/logout", "POST");
  // A full page load, so that the browser forgets what it has shown
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign("/admin/login");
}

function Mark() {
  return (
    <svg className="size-6" viewBox="64 64 384 384" aria-hidden="true">
      <path
        fill="currentColor"
        d="M303.44 69.95A192 192 0 1 0 442.05 208.56L359.31 208.56A113.68 113.68 0 1 1 303.44 152.69Z"
      />
      <path
        className="fill-sidebar-primary"
        d="M332.08 64L448 64L448 179.92L394.29 179.92L394.29 117.71L332.08 117.71Z"
      />
    </svg>
  );
}

function initials(name: string) {
  const words = name.trim().split(/\s+/);
  return [words[0], words.length > 1 ? words.at(-1) : ""].map((word) => word?.[0] ?? "").join("");
}

type PanelSidebarProps = {
  panel: { user: { name: string; email: string }; unread: Record<EntryKind, number> };
};

/** Client component: the menu of the panel. It marks the page that is open. */
export function PanelSidebar({ panel }: PanelSidebarProps) {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();
  const isOpen = (href: string) =>
    pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <Link
          className="flex h-10 items-center rounded-md px-1 text-white outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          href="/admin"
          onClick={() => setOpenMobile(false)}
        >
          <span className="hidden group-data-[collapsible=icon]:block">
            <Mark />
            <span className="sr-only">Dashboard</span>
          </span>
          <Logo className="w-[132px] group-data-[collapsible=icon]:hidden" />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Admin panel">
          {groups.map(({ title, items }) => (
            <SidebarGroup key={title ?? "first"}>
              {title && <SidebarGroupLabel>{title}</SidebarGroupLabel>}
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map(({ href, title, icon: Icon, kind }) => {
                    const unread = kind ? panel.unread[kind] : 0;
                    return (
                      <SidebarMenuItem key={href}>
                        <SidebarMenuButton asChild isActive={isOpen(href)} tooltip={title}>
                          <Link
                            href={href}
                            aria-current={isOpen(href) ? "page" : undefined}
                            onClick={() => setOpenMobile(false)}
                          >
                            <Icon />
                            <span>{title}</span>
                          </Link>
                        </SidebarMenuButton>
                        {unread > 0 && (
                          <SidebarMenuBadge>
                            {unread > 99 ? "99+" : unread}
                            <span className="sr-only"> new</span>
                          </SidebarMenuBadge>
                        )}
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" aria-label={`Account of ${panel.user.name}`}>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-accent text-xs font-medium text-white uppercase">
                    {initials(panel.user.name)}
                  </span>
                  <span className="grid min-w-0 flex-1 text-left leading-tight">
                    <span className="truncate font-medium text-white">{panel.user.name}</span>
                    <span className="truncate text-xs">{panel.user.email}</span>
                  </span>
                  <ChevronsUpDownIcon className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56"
                side={isMobile ? "top" : "right"}
                align="end"
                sideOffset={8}
              >
                <DropdownMenuLabel className="truncate">{panel.user.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  {/* The website is a document of its own, not a page of the panel */}
                  <a href="/" target="_blank">
                    <ExternalLinkIcon />
                    Open the website
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={signOut}>
                  <LogOutIcon />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
