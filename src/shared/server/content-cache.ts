import { revalidateTag } from "next/cache";

/** What the pages of the site read from the database. Also the names of the cache tags. */
export type ContentKind = "projects" | "products" | "jobs" | "posts";

/** Shows a change on the site from the next visit on. */
export function refreshContent(kind: ContentKind | "footer") {
  revalidateTag(kind, { expire: 0 });
}

/** Without a database the site shows the sample content, so that it still builds. */
export const hasDatabase = () => Boolean(process.env.DATABASE_URL);
