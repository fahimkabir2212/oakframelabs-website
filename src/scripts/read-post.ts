import type { BodyNode } from "@/features/blog/data/post-body";
import { postBody } from "@/features/blog/server/body-schema";

const text = (value: string, mark?: "bold" | "italic"): BodyNode => ({
  type: "text",
  text: value,
  ...(mark && { marks: [{ type: mark }] }),
});

/** One line, with **bold** and *italic*. */
function readLine(line: string): BodyNode[] {
  return line
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) => {
      if (part.startsWith("**")) return text(part.slice(2, -2), "bold");
      return part.startsWith("*") ? text(part.slice(1, -1), "italic") : text(part);
    });
}

/** Lines that follow each other stay one paragraph, with a line break between them. */
const paragraph = (lines: string[]): BodyNode => ({
  type: "paragraph",
  content: lines.flatMap((line, index) => [
    ...(index > 0 ? [{ type: "hardBreak" } as const] : []),
    ...readLine(line),
  ]),
});

const bullet = /^- /;
const numbered = /^(\d+)\. /;

/** What stands between two empty lines. */
function readBlock(block: string): BodyNode {
  const lines = block.split("\n");
  const heading = /^(##|###) (.+)$/.exec(block);
  if (heading)
    return {
      type: "heading",
      attrs: { level: heading[1].length },
      content: readLine(heading[2]),
    };
  for (const [type, mark] of [["bulletList", bullet] as const, ["orderedList", numbered] as const])
    if (lines.every((line) => mark.test(line)))
      return {
        type,
        ...(type === "orderedList" && { attrs: { start: Number(numbered.exec(block)?.[1]) } }),
        content: lines.map((line) => ({
          type: "listItem",
          content: [paragraph([line.replace(mark, "")])],
        })),
      };
  return paragraph(lines);
}

/**
 * Reads a post from a file in the posts folder: its fields between two lines of ---, then the
 * text. That is Markdown, but only the parts in use: headings, lists, bold and italic.
 */
export function readPost(file: string) {
  const [, head, markdown] = /^---\n([\s\S]+?)\n---\n([\s\S]+)$/.exec(
    file.replaceAll("\r\n", "\n"),
  ) ?? ["", "", ""];
  const fields = new Map(
    head.split("\n").map((line) => {
      const [name] = line.split(": ", 1);
      return [name, line.slice(name.length + 2).trim()];
    }),
  );
  const field = (name: string) => {
    const value = fields.get(name);
    if (!value) throw new Error(`A post has no ${name}`);
    return value;
  };
  const body: BodyNode = {
    type: "doc",
    content: markdown
      .trim()
      .split(/\n{2,}/)
      .map(readBlock),
  };

  return {
    title: field("title"),
    slug: field("slug"),
    summary: field("summary"),
    topic: field("topic"),
    imageAlt: field("imageAlt"),
    seoTitle: field("seoTitle"),
    seoDescription: field("seoDescription"),
    // The same check as in the admin panel
    body: postBody.parse(JSON.stringify(body)),
  };
}
