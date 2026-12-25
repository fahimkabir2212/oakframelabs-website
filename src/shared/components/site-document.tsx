import type { ReactNode } from "react";
import { inter } from "@/shared/config/font";
import { Scrollbar } from "./scrollbar";
import { SiteShell } from "./site-shell";
import { Toasts } from "./toasts";
import "@/app/globals.css";

/** The whole document of the website. The admin panel has another, with styles of its own. */
export function SiteDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-svh flex-col">
        <SiteShell>{children}</SiteShell>
        <Scrollbar />
        <Toasts />
      </body>
    </html>
  );
}
