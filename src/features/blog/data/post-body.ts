/**
 * The text of a post, as the editor of the admin panel makes it: blocks inside blocks. It is
 * kept as data and not as HTML, so that nothing but these parts can ever get onto the site.
 */
export const nodeTypes = [
  "doc",
  "paragraph",
  "heading",
  "bulletList",
  "orderedList",
  "listItem",
  "blockquote",
  "codeBlock",
  "image",
  "horizontalRule",
  "hardBreak",
  "text",
] as const;

export const markTypes = ["bold", "italic", "strike", "code", "link"] as const;

export type BodyMark = { type: (typeof markTypes)[number]; attrs?: { href?: string } };

export type BodyNode = {
  type: (typeof nodeTypes)[number];
  text?: string;
  marks?: BodyMark[];
  attrs?: {
    /** Of a heading: 2 or 3. The title of the post is the only 1. */
    level?: number;
    /** Of a numbered list: its first number. */
    start?: number;
    /** Of a picture. */
    src?: string;
    alt?: string | null;
    width?: number | null;
    height?: number | null;
  };
  content?: BodyNode[];
};

const wordsPerMinute = 220;

/** The words in a part of the body, without any formatting. */
export function plainText(node: BodyNode): string {
  if (node.type === "hardBreak") return " ";
  if (node.text) return node.text;
  const isLine = ["paragraph", "heading", "codeBlock"].includes(node.type);
  return (node.content ?? []).map(plainText).join("") + (isLine ? " " : "");
}

export const countWords = (body: BodyNode) => plainText(body).split(/\s+/).filter(Boolean).length;

export const readingMinutes = (body: BodyNode) =>
  Math.max(1, Math.round(countWords(body) / wordsPerMinute));

/** Turns a title into the last part of a web address. */
export const toSlug = (title: string) =>
  title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-|-$/g, "");

export type Heading = { id: string; text: string; level: number };

/** The headings in order, each with an id of its own to link to. */
export function findHeadings(body: BodyNode): Heading[] {
  const used = new Set<string>();
  return (body.content ?? [])
    .filter(({ type }) => type === "heading")
    .map((node) => {
      const text = plainText(node).trim();
      const base = `s-${toSlug(text)}`;
      let id = base;
      for (let count = 2; used.has(id); count += 1) id = `${base}-${count}`;
      used.add(id);
      return { id, text, level: node.attrs?.level ?? 2 };
    });
}
