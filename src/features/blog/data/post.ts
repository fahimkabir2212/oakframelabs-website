import { countWords, readingMinutes, type BodyNode } from "./post-body";

/** What a list of posts shows of each. */
export type PostSummary = {
  /** The last part of the page's address: /blog/<slug>. */
  slug: string;
  title: string;
  summary: string;
  topic: string;
  imageUrl: string | null;
  imageAlt: string | null;
  minutes: number;
  /** As ISO text. Null only for a draft that was never on the site. */
  publishedAt: string | null;
  updatedAt: string;
};

export type Post = PostSummary & {
  body: BodyNode;
  /** Empty if the firm itself is the author. */
  author: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  words: number;
};

export const summaryFields = {
  slug: true,
  title: true,
  summary: true,
  topic: true,
  imageUrl: true,
  imageAlt: true,
  body: true,
  publishedAt: true,
  updatedAt: true,
} as const;

export const postFields = {
  ...summaryFields,
  author: true,
  seoTitle: true,
  seoDescription: true,
} as const;

type SummaryRow = Omit<PostSummary, "minutes" | "publishedAt" | "updatedAt"> & {
  /** Checked by the schema when it was saved. */
  body: unknown;
  publishedAt: Date | null;
  updatedAt: Date;
};

type PostRow = SummaryRow & Pick<Post, "author" | "seoTitle" | "seoDescription">;

export function toSummary({ body, publishedAt, updatedAt, ...row }: SummaryRow): PostSummary {
  return {
    ...row,
    minutes: readingMinutes(body as BodyNode),
    publishedAt: publishedAt?.toISOString() ?? null,
    updatedAt: updatedAt.toISOString(),
  };
}

export function toPost(row: PostRow): Post {
  const body = row.body as BodyNode;
  return {
    ...toSummary(row),
    body,
    words: countWords(body),
    author: row.author,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
  };
}

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));
