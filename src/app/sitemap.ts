import type { MetadataRoute } from "next";
import { contactLink, mainLinks, site } from "@/shared/config/site";

/** Lists every page in the menu. Add pages here that the menu doesn't have. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...mainLinks.map(({ href }) => href), contactLink.href];

  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
