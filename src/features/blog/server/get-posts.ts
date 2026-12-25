import { cacheLife, cacheTag } from "next/cache";
import { hasDatabase } from "@/shared/server/content-cache";
import { getDb } from "@/shared/server/db";
import {
  postFields,
  summaryFields,
  toPost,
  toSummary,
  type Post,
  type PostSummary,
} from "../data/post";

/** The posts on the site, newest first. Without a database there are none. */
export async function getPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  if (!hasDatabase()) return [];
  const posts = await getDb().post.findMany({
    where: { published: true },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    select: summaryFields,
  });
  return posts.map(toSummary);
}

/** One post that is on the site, or null. */
export async function findPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  if (!hasDatabase()) return null;
  const post = await getDb().post.findUnique({
    where: { slug, published: true },
    select: postFields,
  });
  return post && toPost(post);
}

/** Where a post is now that had this address before. */
export async function findMovedPost(oldSlug: string): Promise<string | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  if (!hasDatabase()) return null;
  const post = await getDb().post.findFirst({
    where: { oldSlugs: { has: oldSlug }, published: true },
    select: { slug: true },
  });
  return post?.slug ?? null;
}

/** For generateStaticParams, which needs at least one page: without posts, one that is not found. */
export async function getPostParams() {
  const posts = await getPosts();
  return posts.length ? posts.map(({ slug }) => ({ slug })) : [{ slug: "no-posts-yet" }];
}

/** Other posts to read next: about the same topic first, then the newest. */
export async function getRelatedPosts({ slug, topic }: PostSummary, count = 3) {
  const others = (await getPosts()).filter((post) => post.slug !== slug);
  return [
    ...others.filter((post) => post.topic === topic),
    ...others.filter((post) => post.topic !== topic),
  ].slice(0, count);
}
