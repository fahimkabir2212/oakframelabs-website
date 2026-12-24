"use client";

import { useState, type FormEvent, type ReactNode } from "react";

type FormProps = {
  label: string;
  /** Address the form posts to. Empty means the form is not connected yet. */
  endpoint: string;
  /** Set this when the form has a file field, or only the name of the file is sent. */
  hasFiles?: boolean;
  children: ReactNode;
};

/**
 * Client component around server-rendered fields. With an endpoint the browser
 * posts the form there. Without one it says plainly that nothing was sent.
 */
export function Form({ label, endpoint, hasFiles = false, children }: FormProps) {
  const [note, setNote] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (endpoint) return;
    event.preventDefault();
    setNote("This form isn’t connected yet, so your message was not sent.");
  }

  return (
    <form
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      method="post"
      action={endpoint || undefined}
      encType={hasFiles ? "multipart/form-data" : undefined}
      aria-label={label}
      onSubmit={handleSubmit}
    >
      {children}
      <p
        className="col-span-full max-w-none bg-note px-4 py-3 text-note-ink empty:hidden"
        role="status"
      >
        {note}
      </p>
    </form>
  );
}
