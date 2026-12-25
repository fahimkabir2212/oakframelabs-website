"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/shared/components/button";
import { Reveal } from "@/shared/components/reveal";

type PostFilterProps = {
  topics: string[];
  /** Each post arrives already rendered on the server. */
  posts: { slug: string; topic: string; content: ReactNode }[];
};

const step = 9;

/**
 * Client component: shows the posts about one topic, some at a time. All of them are in the
 * page from the start, so that search engines find every link.
 */
export function PostFilter({ topics, posts }: PostFilterProps) {
  const [topic, setTopic] = useState<string | null>(null);
  const [count, setCount] = useState(step);
  const found = posts.filter((post) => topic === null || post.topic === topic);
  const shown = new Set(found.slice(0, count).map(({ slug }) => slug));

  return (
    <>
      <Reveal className="flex flex-wrap items-center justify-between gap-x-16 gap-y-3">
        <h2>All posts</h2>
        {topics.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter posts by topic">
            {[null, ...topics].map((option) => (
              <button
                key={option ?? "all"}
                className="h-11 cursor-pointer rounded-[22px] border border-edge px-[18px] text-md/[normal] font-medium hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-mist"
                type="button"
                aria-pressed={topic === option}
                onClick={() => {
                  setTopic(option);
                  setCount(step);
                }}
              >
                {option ?? "All topics"}
              </button>
            ))}
          </div>
        )}
      </Reveal>
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map(({ slug, content }) => (
          <div key={slug} hidden={!shown.has(slug)}>
            <Reveal>{content}</Reveal>
          </div>
        ))}
      </div>
      {found.length > count && (
        <Button className="self-center" tone="dark" onClick={() => setCount(count + step)}>
          Show more posts
        </Button>
      )}
    </>
  );
}
