"use client";

import { useState, type ReactNode } from "react";
import { CheckedForm, type Refusal } from "./checked-form";
import { showToast } from "./toasts";

type FormProps = {
  label: string;
  /** The API the fields go to. */
  endpoint: string;
  children: ReactNode;
};

const failure = "This could not be sent. Please check your connection and try again.";

async function send(endpoint: string, body: FormData) {
  try {
    const response = await fetch(endpoint, { method: "POST", body });
    return {
      ok: response.ok,
      ...((await response.json()) as Refusal & { message?: string }),
    };
  } catch {
    return { ok: false, error: failure };
  }
}

/**
 * Client component around server-rendered fields. Sends them and says how it went. Once
 * they have arrived it empties the fields, and closes the modal it is in.
 */
export function Form({ label, endpoint, children }: FormProps) {
  const [sent, setSent] = useState(0);

  async function handleSend(form: HTMLFormElement) {
    const { ok, message = "", ...refusal } = await send(endpoint, new FormData(form));
    if (!ok) return refusal;
    form.closest("dialog")?.close();
    showToast(message);
    setSent((count) => count + 1);
  }

  return (
    <CheckedForm
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      method="post"
      action={endpoint}
      encType="multipart/form-data"
      aria-label={label}
      onSend={handleSend}
    >
      {/* A new key brings back empty fields */}
      <div key={sent} className="contents">
        {children}
      </div>
    </CheckedForm>
  );
}
