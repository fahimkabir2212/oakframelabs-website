import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Prisma } from "@/generated/prisma/client";
import { getDb } from "@/shared/server/db";
import { readPost } from "./read-post";

const folder = join(import.meta.dirname, "posts");

/**
 * Adds the posts of the posts folder as drafts, without a cover. A post whose address is taken
 * already stays as it is, so that running this again never undoes what was changed since.
 */
export async function addPosts() {
  const { post: table } = getDb();
  const posts = readdirSync(folder)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => readPost(readFileSync(join(folder, name), "utf8")));
  const slugs = posts.map(({ slug }) => slug);
  const saved = await table.findMany({
    where: { OR: [{ slug: { in: slugs } }, { oldSlugs: { hasSome: slugs } }] },
    select: { slug: true, oldSlugs: true },
  });
  const taken = new Set(saved.flatMap(({ slug, oldSlugs }) => [slug, ...oldSlugs]));
  const added = posts.filter(({ slug }) => !taken.has(slug));
  await table.createMany({
    data: added.map((post) => ({ ...post, body: post.body as Prisma.InputJsonObject })),
  });
  console.log(
    `Blog posts added as drafts: ${added.length}, there already: ${posts.length - added.length}`,
  );
}
