import type { MetadataRoute } from "next";
import { getRoles } from "@/features/careers";
import { getPosts } from "@/features/blog";
import { contactLink, mainLinks, site } from "@/shared/config/site";

/** Lists every page in the menu and every open role and every post. Add other pages here. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [roles, posts] = await Promise.all([getRoles(), getPosts()]);
  const paths = [
    "",
    // An empty blog is nothing to find yet
    ...mainLinks.map(({ href }) => href).filter((href) => href !== "/blog" || posts.length > 0),
    contactLink.href,
    ...roles.map(({ slug }) => `/careers/${slug}`),
  ];

  return [
    ...paths.map((path) => ({ url: `${site.url}${path}` })),
    ...posts.map(({ slug, updatedAt, imageUrl }) => ({
      url: `${site.url}/blog/${slug}`,
      lastModified: updatedAt,
      images: imageUrl ? [imageUrl] : undefined,
    })),
  ];
}
