"use client";

import { MoreHorizontalIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { showToast } from "@/shared/components/toasts";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { callApi } from "../call-api";
import { ConfirmDelete, type Removal } from "./confirm-delete";

type RowMenuProps = {
  /** What the row is about, for screen readers. */
  name: string;
  /** Pages to open. `outside` is for anything that isn't in the panel. */
  links?: { label: string; href: string; outside?: boolean }[];
  /** Something to do at once, by calling an API. */
  action?: { label: string; endpoint: string };
  removal?: Removal;
};

/** Client component: the three dots at the end of a table row. */
export function RowMenu({ name, links = [], action, removal }: RowMenuProps) {
  const [asking, setAsking] = useState(false);

  async function act(endpoint: string) {
    const { ok, message, error } = await callApi(endpoint, "POST");
    showToast((ok ? message : error) ?? "", { failed: !ok });
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            className="relative z-1"
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${name}`}
          >
            <MoreHorizontalIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          {links.map(({ label, href, outside }) => (
            <DropdownMenuItem key={label} asChild>
              {outside ? (
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              ) : (
                <Link href={href}>{label}</Link>
              )}
            </DropdownMenuItem>
          ))}
          {action && (
            <DropdownMenuItem onSelect={() => act(action.endpoint)}>
              {action.label}
            </DropdownMenuItem>
          )}
          {removal && (
            <>
              {(links.length > 0 || action) && <DropdownMenuSeparator />}
              <DropdownMenuItem variant="destructive" onSelect={() => setAsking(true)}>
                {removal.label}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {removal && <ConfirmDelete {...removal} open={asking} onOpenChange={setAsking} />}
    </>
  );
}
