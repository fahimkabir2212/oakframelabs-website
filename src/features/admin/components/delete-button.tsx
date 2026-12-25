"use client";

import { Trash2Icon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { ConfirmDelete, type Removal } from "./confirm-delete";

/** Client component: deletes what the page shows, after asking. */
export function DeleteButton(removal: Removal) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>
        <Trash2Icon />
        {removal.label}
      </Button>
      <ConfirmDelete {...removal} open={open} onOpenChange={setOpen} />
    </>
  );
}
