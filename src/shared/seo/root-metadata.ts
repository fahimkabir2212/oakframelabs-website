import type { Metadata } from "next";
import { site } from "@/shared/config/site";

/** The start for both root layouts: the website and the admin panel. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Lets search results show large pictures of the site
  robots: { "max-image-preview": "large" },
};
