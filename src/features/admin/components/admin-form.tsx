"use client";

import { useRouter } from "next/navigation";
import { useState, type ComponentProps, type ReactNode } from "react";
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
  /**
   * The text of the button, or null when the fields have buttons of their own. One with a name
   * and a value sets that field, and its data-done is what to say once it is saved.
   */
  button?: string | null;
  children: ReactNode;
};

/** Client component: sends the form around it, and shows that it is busy. */
export function SendButton({ children, ...props }: ComponentProps<typeof Button>) {
  const busy = useFormBusy();
  return (
    <Button {...props} type="submit" disabled={busy}>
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

  async function handleSend(form: HTMLFormElement, pressed?: HTMLElement | null) {
    const data = new FormData(form);
    if (pressed instanceof HTMLButtonElement && pressed.name) data.set(pressed.name, pressed.value);
    const answer = await callApi(endpoint, method, data);
    if (!answer.ok) return answer;
    showToast(pressed?.dataset.done ?? answer.message ?? "");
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
      {button && <SendButton className="self-start">{button}</SendButton>}
    </CheckedForm>
  );
}
