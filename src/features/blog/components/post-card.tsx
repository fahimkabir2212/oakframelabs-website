import Link from "next/link";
import { UploadedPicture } from "@/shared/components/uploaded-picture";
import { pictureShapes } from "@/shared/config/picture-shapes";
import type { PostSummary } from "../data/post";
import { PostFacts } from "./post-facts";

/** One post in a list. The wide one is for the newest: the picture beside the text. */
export function PostCard({ post, wide = false }: { post: PostSummary; wide?: boolean }) {
  return (
    <Link
      className={`group/card grid grid-cols-1 content-start gap-5 ${
        wide
          ? "md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center md:gap-10 lg:gap-16"
          : ""
      }`}
      href={`/blog/${post.slug}`}
    >
      <UploadedPicture
        url={post.imageUrl}
        alt={post.imageAlt}
        className={pictureShapes.posts.className}
        sizes={
          wide
            ? "(max-width: 800px) 100vw, 740px"
            : "(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 410px"
        }
        priority={wide}
      />
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">{post.topic}</p>
        {wide ? (
          <h2 className="decoration-1 underline-offset-[5px] group-hover/card:underline">
            {post.title}
          </h2>
        ) : (
          <h3 className="text-title decoration-1 underline-offset-[5px] group-hover/card:underline">
            {post.title}
          </h3>
        )}
        <p className="text-quiet">{post.summary}</p>
        <PostFacts post={post} />
      </div>
    </Link>
  );
}
