import { formatDate, type PostSummary } from "../data/post";

/** The small line with the date of a post and how long it takes to read. */
export function PostFacts({ post, author }: { post: PostSummary; author?: string | null }) {
  const facts = [
    author,
    post.publishedAt ? (
      <time key="date" dateTime={post.publishedAt}>
        {formatDate(post.publishedAt)}
      </time>
    ) : (
      "Not published yet"
    ),
    `${post.minutes} min read`,
  ].filter(Boolean);

  return (
    <p className="flex flex-wrap gap-x-2 text-sm text-quiet">
      {facts.map((fact, index) => (
        <span key={index} className="flex gap-x-2">
          {index > 0 && <span aria-hidden="true">·</span>}
          {fact}
        </span>
      ))}
    </p>
  );
}
