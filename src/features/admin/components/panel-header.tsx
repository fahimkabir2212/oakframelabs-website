"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/ui/breadcrumb";
import { Separator } from "@/shared/ui/separator";
import { SidebarTrigger } from "@/shared/ui/sidebar";
import { contentKinds, entryKinds, isContentKind, isEntryKind } from "../data/kinds";

/** The list that is open, and what is open from it. */
function readPath(pathname: string) {
  const [, , area, kind = "", id] = pathname.split("/");
  if (area === "team") return { list: "Team" };
  if (area === "footer") return { list: "Footer" };
  if (area === "entries" && isEntryKind(kind))
    return { list: entryKinds[kind].title, item: id && entryKinds[kind].one };
  if (area === "content" && isContentKind(kind)) {
    const { title, one } = contentKinds[kind];
    return { list: title, item: id && `${id === "new" ? "New" : "Edit"} ${one}` };
  }
  return {};
}

/** Client component: the bar over every page, which tells where in the panel it is. */
export function PanelHeader() {
  const pathname = usePathname();
  const { list, item } = readPath(pathname);

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 lg:px-6">
      <SidebarTrigger className="-ml-1.5" />
      <Separator orientation="vertical" className="mr-2 h-4 data-vertical:self-center" />
      <Breadcrumb>
        <BreadcrumbList className="flex-nowrap">
          {list && item ? (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={pathname.split("/").slice(0, -1).join("/")}>{list}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{item}</BreadcrumbPage>
              </BreadcrumbItem>
            </>
          ) : (
            <BreadcrumbItem>
              <BreadcrumbPage>{list ?? "Dashboard"}</BreadcrumbPage>
            </BreadcrumbItem>
          )}
        </BreadcrumbList>
      </Breadcrumb>
    </header>
  );
}
