import type { Footer } from "@/shared/config/footer";
import { site } from "@/shared/config/site";

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

/** Facts about the page for search engines, as schema.org JSON-LD. */
function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}

/** The firm and its website. Add the address and phone once they are known. */
export function SiteStructuredData({ email, socials }: Pick<Footer, "email" | "socials">) {
  return (
    <JsonLd
      graph={[
        {
          "@type": "Organization",
          "@id": organizationId,
          name: site.name,
          url: site.url,
          logo: `${site.url}/icon.svg`,
          description: site.description,
          email: email ?? undefined,
          sameAs: socials.length > 0 ? socials.map(({ url }) => url) : undefined,
          makesOffer: site.services.map(({ name }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
        {
          "@type": "WebSite",
          "@id": websiteId,
          name: site.name,
          url: site.url,
          inLanguage: "en",
          publisher: { "@id": organizationId },
        },
      ]}
    />
  );
}

type ArticleFacts = {
  path: string;
  title: string;
  description: string;
  topic: string;
  words: number;
  /** Without one the firm itself is the author. */
  author: string | null;
  imageUrl: string | null;
  publishedAt: string | null;
  updatedAt: string;
};

/** One post of the blog. */
export function ArticleStructuredData({ article }: { article: ArticleFacts }) {
  const url = `${site.url}${article.path}`;

  return (
    <JsonLd
      graph={[
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          mainEntityOfPage: url,
          url,
          headline: article.title,
          description: article.description,
          image: article.imageUrl ? [article.imageUrl] : undefined,
          datePublished: article.publishedAt ?? undefined,
          dateModified: article.updatedAt,
          articleSection: article.topic,
          wordCount: article.words,
          inLanguage: "en",
          author: article.author
            ? { "@type": "Person", name: article.author, worksFor: { "@id": organizationId } }
            : { "@type": "Organization", "@id": organizationId, name: site.name, url: site.url },
          publisher: {
            "@type": "Organization",
            "@id": organizationId,
            name: site.name,
            url: site.url,
          },
          isPartOf: { "@id": websiteId },
        },
      ]}
    />
  );
}

/** The path from the home page to this page. */
export function BreadcrumbStructuredData({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <JsonLd
      graph={[
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            ...trail.map(({ name, path }, index) => ({
              "@type": "ListItem",
              position: index + 2,
              name,
              item: `${site.url}${path}`,
            })),
          ],
        },
      ]}
    />
  );
}
