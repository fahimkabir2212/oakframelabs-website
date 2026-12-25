import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { TextLink } from "@/shared/components/text-link";
import { getPosts } from "../server/get-posts";
import { PostCard } from "./post-card";

/** The three newest posts, for the home page. Nothing while there are none. */
export async function LatestPosts() {
  const posts = (await getPosts()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <Section>
      <Reveal className="flex flex-wrap items-center justify-between gap-x-16 gap-y-3">
        <h2>From the blog</h2>
        <TextLink href="/blog">Read all posts</TextLink>
      </Reveal>
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Reveal key={post.slug}>
            <PostCard post={post} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
