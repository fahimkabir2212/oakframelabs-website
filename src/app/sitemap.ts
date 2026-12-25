import type { MetadataRoute } from "next";
import { getRoles } from "@/features/careers";
import { contactLink, mainLinks, site } from "@/shared/config/site";

/** Lists every page in the menu and every open role. Add other pages here. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const roles = await getRoles();
  const paths = [
    "",
    ...mainLinks.map(({ href }) => href),
    contactLink.href,
    ...roles.map(({ slug }) => `/careers/${slug}`),
  ];

  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
