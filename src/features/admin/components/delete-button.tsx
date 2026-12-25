"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { showToast, Toasts } from "@/shared/components/toasts";
import { callApi } from "../call-api";
import { ActionButton } from "./action-button";

type DeleteButtonProps = {
  /** The word on the button. */
  label?: string;
  endpoint: string;
  /** What is deleted, such as "this application and its resume". */
  what: string;
  /** The page to open afterwards. */
  after: string;
};

/** Client component: asks before it deletes. */
export function DeleteButton({ label = "Delete", endpoint, what, after }: DeleteButtonProps) {
  const router = useRouter();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);

  async function remove() {
    setBusy(true);
    const answer = await callApi(endpoint, "DELETE");
    setBusy(false);
    if (!answer.ok) {
      showToast(answer.error ?? "", { failed: true, from: dialog.current });
      return;
    }
    dialog.current?.close();
    showToast(answer.message ?? "");
    router.push(after);
    router.refresh();
  }

  return (
    <>
      <ActionButton tone="danger" onClick={() => dialog.current?.showModal()}>
        {label}
      </ActionButton>
      <dialog
        ref={dialog}
        id={id}
        className="on-light m-auto w-[min(440px,calc(100vw-32px))] bg-card p-7 text-ink backdrop:bg-ink/70"
        aria-label={label}
      >
        <h2 className="text-title">
          {label} {what}?
        </h2>
        <p className="mt-2 mb-6 text-md text-quiet">This can’t be undone.</p>
        <div className="flex flex-wrap items-center gap-3">
          {/* First, so that it has the focus */}
          <ActionButton tone="quiet" onClick={() => dialog.current?.close()}>
            Cancel
          </ActionButton>
          <ActionButton tone="danger" onClick={remove} disabled={busy}>
            {busy ? "One moment…" : label}
          </ActionButton>
        </div>
        <Toasts id={id} />
      </dialog>
    </>
  );
}
