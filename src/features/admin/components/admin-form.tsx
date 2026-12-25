"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { CheckedForm } from "@/shared/components/checked-form";
import { showToast } from "@/shared/components/toasts";
import { callApi } from "../call-api";
import { ActionButton } from "./action-button";

type AdminFormProps = {
  label: string;
  /** The API that saves the fields. */
  endpoint: string;
  method: "POST" | "PUT" | "PATCH";
  /** The page to open once it is saved. Without one the form stays. */
  after?: string;
  /** The text of the button. */
  button?: string;
  children: ReactNode;
};

/** Client component around server-rendered fields: saves them and shows the page afresh. */
export function AdminForm({
  label,
  endpoint,
  method,
  after,
  button = "Save",
  children,
}: AdminFormProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleSend(form: HTMLFormElement) {
    setBusy(true);
    const answer = await callApi(endpoint, method, new FormData(form));
    setBusy(false);
    if (!answer.ok) return answer;
    showToast(answer.message ?? "");
    if (after) router.push(after);
    router.refresh();
  }

  return (
    <CheckedForm
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      method="post"
      aria-label={label}
      onSend={handleSend}
    >
      {children}
      <ActionButton type="submit" className="justify-self-start" disabled={busy}>
        {busy ? "One moment…" : button}
      </ActionButton>
    </CheckedForm>
  );
}
