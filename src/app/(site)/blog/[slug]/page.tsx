import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  PostArticle,
  PostHero,
  findMovedPost,
  findPost,
  getPostParams,
  getRelatedPosts,
} from "@/features/blog";
import { PageTransition } from "@/shared/components/page-transition";
import { pageMetadata } from "@/shared/seo/metadata";
import { ArticleStructuredData, BreadcrumbStructuredData } from "@/shared/seo/structured-data";

type Props = PageProps<"/blog/[slug]">;

export const generateStaticParams = getPostParams;

/** An address that isn’t here waits for its page, so that it answers with a real 404. */
export const ensureStatic = "navigation";

/** The post. An address that it had before leads to the one it has now. */
async function readPost({ params }: Props) {
  const { slug } = await params;
  const post = await findPost(slug);
  if (post) return post;
  const moved = await findMovedPost(slug);
  if (moved) permanentRedirect(`/blog/${moved}`);
  notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const post = await readPost(props);
  const metadata = pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.summary,
    path: `/blog/${post.slug}`,
    article: {
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: post.author ? [post.author] : undefined,
      section: post.topic,
    },
  });
  return {
    ...metadata,
    authors: post.author ? [{ name: post.author }] : undefined,
    alternates: { ...metadata.alternates, types: { "application/rss+xml": "/blog/rss.xml" } },
  };
}

export default async function Page(props: Props) {
  const post = await readPost(props);
  const path = `/blog/${post.slug}`;

  return (
    <>
      <BreadcrumbStructuredData
        trail={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ]}
      />
      <ArticleStructuredData
        article={{ ...post, path, description: post.seoDescription ?? post.summary }}
      />
      <PostHero post={post} />
      <PageTransition>
        <PostArticle post={post} related={await getRelatedPosts(post)} />
      </PageTransition>
    </>
  );
}
