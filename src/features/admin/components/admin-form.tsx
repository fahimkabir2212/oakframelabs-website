"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { CheckedForm, useFormBusy } from "@/shared/components/checked-form";
import { showToast } from "@/shared/components/toasts";
import { Button } from "@/shared/ui/button";
import { Spinner } from "@/shared/ui/spinner";
import { callApi } from "../call-api";

type AdminFormProps = {
  label: string;
  /** The API that saves the fields. */
  endpoint: string;
  method: "POST" | "PUT" | "PATCH";
  /** The page to open once it is saved. Without one the form stays. */
  after?: string;
  /** Called once it is saved, such as to close a dialog. */
  onSaved?: () => void;
  /** The text of the button. */
  button?: string;
  children: ReactNode;
};

/** Client component: sends the form around it, and shows that it is busy. */
export function SendButton({ children, className }: { children: ReactNode; className?: string }) {
  const busy = useFormBusy();
  return (
    <Button type="submit" className={className} disabled={busy}>
      {busy && <Spinner />}
      {children}
    </Button>
  );
}

/** Client component around server-rendered fields: saves them and shows the page afresh. */
export function AdminForm({
  label,
  endpoint,
  method,
  after,
  onSaved,
  button = "Save",
  children,
}: AdminFormProps) {
  const router = useRouter();

  async function handleSend(form: HTMLFormElement) {
    const answer = await callApi(endpoint, method, new FormData(form));
    if (!answer.ok) return answer;
    showToast(answer.message ?? "");
    onSaved?.();
    if (after) router.push(after);
    router.refresh();
  }

  return (
    <CheckedForm
      className="flex flex-col gap-6"
      method="post"
      aria-label={label}
      onSend={handleSend}
    >
      {children}
      <SendButton className="self-start">{button}</SendButton>
    </CheckedForm>
  );
}
