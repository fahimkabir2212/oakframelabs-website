import type { Metadata } from "next";
import { PostCard, PostFilter, getPosts } from "@/features/blog";
import { Lead, PageHero } from "@/shared/components/page-hero";
import { PageTransition } from "@/shared/components/page-transition";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { pageMetadata } from "@/shared/seo/metadata";
import { BreadcrumbStructuredData } from "@/shared/seo/structured-data";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPosts();
  const metadata = pageMetadata({
    title: "Software development blog",
    description:
      "Practical articles from our team about planning, designing and building web platforms, mobile apps, SaaS products and AI tools.",
    path: "/blog",
  });
  return {
    ...metadata,
    alternates: { ...metadata.alternates, types: { "application/rss+xml": "/blog/rss.xml" } },
    // Nothing to find here before the first post
    ...(posts.length === 0 && { robots: { index: false } }),
  };
}

export default async function Page() {
  const posts = await getPosts();
  const [newest, ...older] = posts;
  const topics = [...new Set(older.map(({ topic }) => topic))].sort();

  return (
    <>
      <BreadcrumbStructuredData trail={[{ name: "Blog", path: "/blog" }]} />
      <PageHero>
        <h1 className="max-w-[620px]">Notes on building software</h1>
        <Lead>What we learn while planning, designing and building software for our clients.</Lead>
      </PageHero>
      <PageTransition>
        <Section light>
          {newest ? (
            <Reveal>
              <PostCard post={newest} wide />
            </Reveal>
          ) : (
            <p className="text-lead text-quiet">Our first posts are on their way.</p>
          )}
        </Section>
        {older.length > 0 && (
          <Section light spacing="joined">
            <PostFilter
              topics={topics}
              posts={older.map((post) => ({
                slug: post.slug,
                topic: post.topic,
                content: <PostCard post={post} />,
              }))}
            />
          </Section>
        )}
      </PageTransition>
    </>
  );
}
