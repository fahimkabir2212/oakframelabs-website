/*
 * Adds only the blog posts: npm run db:seed:posts. For a site that should not get the sample
 * projects, products and jobs of db:seed.
 */
import { getDb } from "@/shared/server/db";
import { addPosts } from "./add-posts";

addPosts()
  .catch((error) => {
    console.error(error.issues?.[0]?.message ?? error);
    process.exitCode = 1;
  })
  .finally(() => getDb().$disconnect());
