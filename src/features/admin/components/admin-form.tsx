"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { CheckedForm, useFormBusy } from "@/shared/components/checked-form";
import { showToast } from "@/shared/components/toasts";
import { Button } from "@/shared/ui/button";
import { Spinner } from "@/shared/ui/spinner";
import { callApi } from "../call-api";
import { useLeaveWarning } from "./use-leave-warning";

type AdminFormProps = {
  label: string;
  /** The API that saves the fields. */
  endpoint: string;
  method: "POST" | "PUT" | "PATCH";
  /** The page to open once it is saved. Without one the form stays. */
  after?: string;
  /**
   * For a long text: stays on the page once it is saved, and asks before changes get lost.
   * Something new then goes to its own page under this address.
   */
  stayUnder?: string;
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
  stayUnder,
  onSaved,
  button = "Save",
  children,
}: AdminFormProps) {
  const router = useRouter();
  const [changed, setChanged] = useState(false);
  useLeaveWarning(changed);

  async function handleSend(form: HTMLFormElement) {
    const answer = await callApi(endpoint, method, new FormData(form));
    if (!answer.ok) return answer;
    showToast(answer.message ?? "");
    onSaved?.();
    setChanged(false);
    if (after) router.push(after);
    else if (stayUnder && answer.id && method === "POST")
      router.replace(`${stayUnder}/${answer.id}`);
    router.refresh();
  }

  return (
    <CheckedForm
      className="flex flex-col gap-6"
      method="post"
      aria-label={label}
      onSend={handleSend}
      onInput={stayUnder && !changed ? () => setChanged(true) : undefined}
    >
      {children}
      <SendButton className="self-start">{button}</SendButton>
    </CheckedForm>
  );
}
