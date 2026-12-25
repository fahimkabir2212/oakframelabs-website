import type { Viewport } from "next";
import type { ReactNode } from "react";
import { SiteDocument } from "@/shared/components/site-document";
import { rootMetadata } from "@/shared/seo/root-metadata";

export const metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#050608",
};

/** A root layout: /admin has another, so nothing of one gets into the other. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteDocument>{children}</SiteDocument>;
}
