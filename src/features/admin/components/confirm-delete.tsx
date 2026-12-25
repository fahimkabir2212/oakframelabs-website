"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { showToast } from "@/shared/components/toasts";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/ui/alert-dialog";
import { Button } from "@/shared/ui/button";
import { Spinner } from "@/shared/ui/spinner";
import { callApi } from "../call-api";

export type Removal = {
  /** The word on the button. */
  label: string;
  endpoint: string;
  /** What is deleted, such as "this application and its resume". */
  what: string;
  /** The page to open afterwards. Without one the page stays. */
  after?: string;
};

type ConfirmDeleteProps = Removal & { open: boolean; onOpenChange: (open: boolean) => void };

/** Client component: asks before something is deleted, and deletes it. */
export function ConfirmDelete({
  label,
  endpoint,
  what,
  after,
  open,
  onOpenChange,
}: ConfirmDeleteProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function remove() {
    setBusy(true);
    const { ok, message, error } = await callApi(endpoint, "DELETE");
    setBusy(false);
    onOpenChange(false);
    showToast((ok ? message : error) ?? "", { failed: !ok });
    if (!ok) return;
    if (after) router.push(after);
    router.refresh();
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {label} {what}?
          </AlertDialogTitle>
          <AlertDialogDescription>This can’t be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button variant="destructive" onClick={remove} disabled={busy}>
            {busy && <Spinner />}
            {label}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
