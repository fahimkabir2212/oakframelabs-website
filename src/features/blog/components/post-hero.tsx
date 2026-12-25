import { Lead, PageHero } from "@/shared/components/page-hero";
import { TextLink } from "@/shared/components/text-link";
import { site } from "@/shared/config/site";
import type { Post } from "../data/post";
import { PostFacts } from "./post-facts";

/** The top of the page of a post. */
export function PostHero({ post }: { post: Post }) {
  return (
    <PageHero>
      <div className="flex">
        <TextLink href="/blog">All posts</TextLink>
      </div>
      <h1 className="max-w-[820px]">{post.title}</h1>
      <Lead className="max-w-[640px]">{post.summary}</Lead>
      <PostFacts post={post} author={post.author ?? site.name} />
    </PageHero>
  );
}
