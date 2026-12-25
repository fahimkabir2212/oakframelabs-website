"use client";

import { CircleCheckIcon, CircleXIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { Toaster } from "sonner";

const colours = {
  "--normal-bg": "var(--popover)",
  "--normal-text": "var(--popover-foreground)",
  "--normal-border": "var(--border)",
  "--border-radius": "var(--radius)",
  fontFamily: "inherit",
} as CSSProperties;

/** Client component: where the messages of the panel appear. */
export function AdminToaster() {
  return (
    <Toaster
      // An open dialog blocks clicks on everything else
      className="pointer-events-auto"
      style={colours}
      position="bottom-right"
      closeButton
      icons={{
        success: <CircleCheckIcon className="size-4 text-chart-3" />,
        error: <CircleXIcon className="size-4 text-destructive" />,
      }}
    />
  );
}
