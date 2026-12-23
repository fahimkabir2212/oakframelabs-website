import type { Metadata } from "next";
import { site } from "@/shared/config/site";

type PageSeo = {
  /** Without the firm's name, which is added after it. Up to about 45 characters. */
  title: string;
  /** One or two sentences for the search result. Up to about 160 characters. */
  description: string;
  path: string;
};

/** The title, description, canonical link and share card of one page. */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle = `${title} | ${site.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
