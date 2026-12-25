import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/shared/config/site";

export const metadata: Metadata = {
  title: { absolute: `Admin | ${site.name}` },
  // Not for search engines
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
