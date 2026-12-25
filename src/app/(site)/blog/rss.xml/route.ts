import { getPosts } from "@/features/blog";
import { site } from "@/shared/config/site";

const escapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

const xml = (text: string) => text.replace(/[&<>"]/g, (character) => escapes[character]);

/** The newest posts for feed readers. */
export async function GET() {
  const posts = (await getPosts()).slice(0, 50);
  const items = posts.map(({ slug, title, summary, topic, publishedAt }) => {
    const url = `${site.url}/blog/${slug}`;
    return `    <item>
      <title>${xml(title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${xml(summary)}</description>
      <category>${xml(topic)}</category>
      ${publishedAt ? `<pubDate>${new Date(publishedAt).toUTCString()}</pubDate>` : ""}
    </item>`;
  });

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(site.name)} blog</title>
    <link>${site.url}/blog</link>
    <atom:link href="${site.url}/blog/rss.xml" rel="self" type="application/rss+xml"/>
    <description>What we learn while planning, designing and building software.</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
