"use client";

import type { ComponentProps } from "react";
import { Button } from "./button";
import { useFormBusy } from "./checked-form";

/** Client component: the button that sends a form, and says so while it does. */
export function SubmitButton({ children, ...props }: Omit<ComponentProps<typeof Button>, "type">) {
  const busy = useFormBusy();
  return (
    <Button {...props} type="submit">
      {busy ? "Sending…" : children}
    </Button>
  );
}
