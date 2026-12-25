"use client";

import { Trash2Icon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { ConfirmDelete, type Removal } from "./confirm-delete";

type DeleteButtonProps = Removal & {
  /** Shows only the icon on phones. */
  short?: boolean;
};

/** Client component: deletes what the page shows, after asking. */
export function DeleteButton({ short, ...removal }: DeleteButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="button" variant="destructive" onClick={() => setOpen(true)}>
        <Trash2Icon />
        <span className={short ? "max-sm:sr-only" : undefined}>{removal.label}</span>
      </Button>
      <ConfirmDelete {...removal} open={open} onOpenChange={setOpen} />
    </>
  );
}
