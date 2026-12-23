"use client";

import { useState, type FormEvent, type ReactNode } from "react";

type FormProps = {
  label: string;
  /** Address the form posts to. Empty means the form is not connected yet. */
  endpoint: string;
  children: ReactNode;
};

/**
 * Client component around server-rendered fields. With an endpoint the browser
 * posts the form there. Without one it says plainly that nothing was sent.
 */
export function Form({ label, endpoint, children }: FormProps) {
  const [note, setNote] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (endpoint) return;
    event.preventDefault();
    setNote("This form isn’t connected yet, so your message was not sent.");
  }

  return (
    <form
      className="form"
      method="post"
      action={endpoint || undefined}
      aria-label={label}
      onSubmit={handleSubmit}
    >
      {children}
      <p className="form-note full" role="status">
        {note}
      </p>
    </form>
  );
}
