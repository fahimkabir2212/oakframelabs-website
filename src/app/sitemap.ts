import type { MetadataRoute } from "next";
import { roles } from "@/features/careers";
import { contactLink, mainLinks, site } from "@/shared/config/site";

/** Lists every page in the menu and every open role. Add other pages here. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...mainLinks.map(({ href }) => href),
    contactLink.href,
    ...roles.map(({ id }) => `/careers/${id}`),
  ];

  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
