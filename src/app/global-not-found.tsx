import type { Metadata, Viewport } from "next";
import { NotFoundHero } from "@/shared/components/not-found-hero";
import { SiteDocument } from "@/shared/components/site-document";
import { rootMetadata } from "@/shared/seo/root-metadata";

export const metadata: Metadata = {
  ...rootMetadata,
  title: `Page not found | ${rootMetadata.applicationName}`,
};

export const viewport: Viewport = {
  themeColor: "#050608",
};

/** For addresses that fit no page. No layout is around it, so it is a whole document. */
export default function GlobalNotFound() {
  return (
    <SiteDocument>
      <NotFoundHero />
    </SiteDocument>
  );
}
