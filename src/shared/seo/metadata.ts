import type { Metadata } from "next";
import { site } from "@/shared/config/site";

/** What a page says about the post on it. */
type ArticleSeo = {
  publishedTime?: string;
  modifiedTime: string;
  authors?: string[];
  section: string;
};

type PageSeo = {
  /** Without the firm's name, which is added after it. Up to about 45 characters. */
  title: string;
  /** One or two sentences for the search result. Up to about 160 characters. */
  description: string;
  path: string;
  /** Only for a post of the blog. */
  article?: ArticleSeo;
};

/** The title, description, canonical link and share card of one page. */
export function pageMetadata({ title, description, path, article }: PageSeo): Metadata {
  const fullTitle = `${title} | ${site.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(article ? { type: "article" as const, ...article } : { type: "website" as const }),
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
